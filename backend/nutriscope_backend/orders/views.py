from rest_framework import viewsets, permissions, status
from rest_framework.response import Response
from rest_framework.decorators import action
from .models import Order
from .serializers import OrderSerializer
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework.filters import OrderingFilter

class OrderViewSet(viewsets.ModelViewSet):
    queryset = Order.objects.select_related('client', 'payment').prefetch_related('items__product')
    serializer_class = OrderSerializer
    permission_classes = [permissions.IsAuthenticated]
    filter_backends = [DjangoFilterBackend, OrderingFilter]
    filterset_fields = ['status', 'client']
    ordering_fields = ['created_at']

    def get_queryset(self):
        user = self.request.user
        base_queryset = Order.objects.select_related('client', 'payment').prefetch_related('items__product')
        if user.role == 'client':
            return base_queryset.filter(client=user).order_by('-created_at')
        elif user.role == 'warehouse':
            return base_queryset.filter(status__in=['paid', 'warehouse']).order_by('created_at')
        elif user.role == 'logistics':
            return base_queryset.filter(status__in=['pending', 'paid', 'warehouse', 'logistics', 'delivery', 'delivered', 'cancelled']).order_by('-created_at')
        elif user.role == 'delivery':
            return base_queryset.filter(status__in=['logistics', 'delivery'], delivery_assignment__driver=user).order_by('-created_at')
        elif user.role == 'agent':
            return base_queryset.filter(status__in=['pending', 'paid', 'delivered']).order_by('-created_at')
        elif user.role == 'producer':
            return base_queryset.filter(items__product__producer=user).distinct().order_by('-created_at')
        return Order.objects.none()

    def perform_create(self, serializer):
        serializer.save(client=self.request.user)

    @action(detail=True, methods=['patch'])
    def status(self, request, pk=None):
        order = self.get_object()
        new_status = request.data.get('status')
        user = request.user
        
        # Vérification stricte des permissions selon le rôle
        if user.role == 'warehouse' and new_status != 'warehouse':
            return Response({'error': 'Les magasiniers ne peuvent que passer en statut warehouse.'}, status=status.HTTP_403_FORBIDDEN)
        if user.role == 'logistics' and new_status not in ['logistics', 'warehouse', 'delivery']:
            return Response({'error': 'La logistique ne peut que passer en statut logistics, warehouse ou delivery.'}, status=status.HTTP_403_FORBIDDEN)
        if user.role == 'delivery' and new_status not in ['delivery', 'delivered']:
            return Response({'error': 'Le livreur ne peut que passer en delivery ou delivered.'}, status=status.HTTP_403_FORBIDDEN)
        if user.role == 'client':
            if new_status != 'cancelled' or order.status != 'pending':
                return Response({'error': 'Les clients ne peuvent qu\'annuler les commandes en attente.'}, status=status.HTTP_403_FORBIDDEN)
            
        if new_status in dict(Order.STATUS_CHOICES).keys():
            if user.role == 'logistics' and new_status == 'logistics':
                driver_email = request.data.get('driver_email')
                if driver_email:
                    try:
                        from django.contrib.auth import get_user_model
                        User = get_user_model()
                        driver_user = User.objects.get(email=driver_email, role='delivery')
                        from delivery.models import DeliveryAssignment
                        DeliveryAssignment.objects.update_or_create(
                            order=order,
                            defaults={'driver': driver_user}
                        )
                    except User.DoesNotExist:
                        return Response({'error': 'Livreur introuvable.'}, status=status.HTTP_400_BAD_REQUEST)
            
            order.status = new_status
            order.save()
            
            # --- Auto Notification Trigger ---
            from notifications.models import Notification
            msg = f"Votre commande #{order.id} est maintenant: {order.get_status_display()}"
            Notification.objects.create(user=order.client, message=msg, type='order')
            
            return Response({'status': order.status, 'message': 'Statut mis à jour'})
            
        return Response({'error': 'Statut invalide'}, status=status.HTTP_400_BAD_REQUEST)

    @action(detail=True, methods=['post'])
    def pay(self, request, pk=None):
        order = self.get_object()
        user = request.user
        if user.role != 'agent':
            return Response({'error': 'Seuls les agents financiers peuvent valider les paiements.'}, status=status.HTTP_403_FORBIDDEN)
            
        action_type = request.data.get('action') # 'paid', 'issue', or 'pay_driver'
        
        from payments.models import Payment
        payment, created = Payment.objects.get_or_create(order=order, defaults={'amount': order.total_price})
        
        if action_type == 'paid':
            payment.status = 'paid'
            payment.save()
            
            # Transition order status to 'paid' so that Warehouse sees it!
            order.status = 'paid'
            order.save()
            
            return Response({'payment_status': payment.status, 'order_status': order.status, 'message': 'Paiement client validé'})
            
        elif action_type == 'issue':
            payment.status = 'failed'
            payment.save()
            return Response({'payment_status': payment.status, 'message': 'Problème de paiement signalé'})
            
        elif action_type == 'pay_driver':
            from delivery.models import DeliveryAssignment
            assignment = getattr(order, 'delivery_assignment', None)
            if assignment:
                from django.utils import timezone
                assignment.delivery_time = timezone.now()
                assignment.save()
            return Response({'message': 'Livreur payé avec succès'})
            
        return Response({'error': 'Action invalide'}, status=status.HTTP_400_BAD_REQUEST)
