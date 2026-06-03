from django.db import models
from django.conf import settings
from orders.models import Order

class LogisticsTask(models.Model):
    STATUS_CHOICES = [
        ('open', 'Ouverte'),
        ('in_progress', 'En cours'),
        ('resolved', 'Résolue'),
    ]
    order = models.ForeignKey(Order, on_delete=models.CASCADE, related_name='logistics_tasks')
    assigned_to = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, blank=True, related_name='logistics_tasks')
    issue_description = models.TextField()
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='open')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Task for Order {self.order.id} - {self.status}"
