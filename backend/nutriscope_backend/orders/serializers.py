from rest_framework import serializers
from .models import Order, OrderItem
from products.serializers import ProductSerializer
from users.serializers import UserSerializer

class OrderItemSerializer(serializers.ModelSerializer):
    product_details = ProductSerializer(source='product', read_only=True)

    class Meta:
        model = OrderItem
        fields = ['id', 'product', 'product_details', 'quantity', 'price']
        read_only_fields = ['price'] # Price is set on backend

from payments.models import Payment

class PaymentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Payment
        fields = ['id', 'amount', 'method', 'status', 'transaction_id', 'created_at']

class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True)
    client_details = UserSerializer(source='client', read_only=True)
    payment_details = PaymentSerializer(source='payment', read_only=True)

    class Meta:
        model = Order
        fields = ['id', 'client', 'client_details', 'status', 'total_price', 'created_at', 'updated_at', 'delivery_address', 'delivery_phone', 'items', 'payment_details']
        read_only_fields = ['client', 'status', 'total_price']

    def create(self, validated_data):
        from django.db import transaction
        from rest_framework import serializers

        items_data = validated_data.pop('items')
        
        with transaction.atomic():
            order = Order.objects.create(**validated_data)
            
            total = 0
            for item_data in items_data:
                product = item_data['product']
                quantity = item_data['quantity']
                
                # Validation du stock
                if product.quantity < quantity:
                    raise serializers.ValidationError({
                        "error": f"Stock insuffisant pour le produit '{product.name_fr}'. Disponible: {product.quantity}"
                    })
                
                # Décrémenter le stock
                product.quantity -= quantity
                product.save()

                price = product.price # Take current price securely from backend
                
                OrderItem.objects.create(
                    order=order,
                    product=product,
                    quantity=quantity,
                    price=price
                )
                total += (price * quantity)
                
            order.total_price = total
            order.save()
            
            # Automatically create default COD pending payment in real database
            Payment.objects.create(
                order=order,
                amount=total,
                method='cod',
                status='pending'
            )
            
        return order
