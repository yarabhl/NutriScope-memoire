from django.db import models
from django.conf import settings
from orders.models import Order

class WarehouseProcessing(models.Model):
    STATUS_CHOICES = [
        ('pending', 'En attente'),
        ('packaging', 'En cours d\'emballage'),
        ('ready', 'Prêt pour expédition'),
    ]
    order = models.ForeignKey(Order, on_delete=models.CASCADE, related_name='warehouse_processings')
    handled_by = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, blank=True, related_name='warehouse_processings')
    packaging_status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    scanned_at = models.DateTimeField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Processing for Order {self.order.id} - {self.packaging_status}"
