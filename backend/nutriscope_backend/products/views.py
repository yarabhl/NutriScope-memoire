from rest_framework import viewsets, permissions
from .models import Category, Product
from .serializers import CategorySerializer, ProductSerializer
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework.filters import SearchFilter, OrderingFilter

class CategoryViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    permission_classes = [permissions.AllowAny]
class ProductViewSet(viewsets.ModelViewSet):
    queryset = Product.objects.select_related('producer', 'category')
    serializer_class = ProductSerializer
    filter_backends = [DjangoFilterBackend, SearchFilter, OrderingFilter]
    filterset_fields = ['category']
    search_fields = ['name_fr', 'name_en', 'description']
    ordering_fields = ['price', 'created_at']

    def get_queryset(self):
        queryset = Product.objects.select_related('producer', 'category')
        producer_param = self.request.query_params.get('producer', None)
        if producer_param:
            if producer_param == 'me' and self.request.user.is_authenticated:
                queryset = queryset.filter(producer=self.request.user)
            elif producer_param.isdigit():
                queryset = queryset.filter(producer_id=int(producer_param))
        return queryset

    def get_permissions(self):
        if self.action in ['create', 'update', 'partial_update', 'destroy']:
            return [permissions.IsAuthenticated()]
        return [permissions.AllowAny()]

    def perform_create(self, serializer):
        from rest_framework.exceptions import PermissionDenied
        if self.request.user.role != 'producer':
            raise PermissionDenied("Seuls les producteurs peuvent ajouter des produits.")
        serializer.save(producer=self.request.user)
