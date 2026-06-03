import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'nutriscope_backend.settings')
django.setup()

from django.contrib.auth import get_user_model
from products.models import Category, Product

User = get_user_model()

def seed():
    print("Seeding database...")
    
    # 1. Categories
    categories = [
        {'name_fr': 'Produits primaires', 'name_en': 'Primary Products', 'slug': 'produits-primaires', 'image_url': 'https://images.unsplash.com/photo-1595855759920-86582396756a?w=500'},
        {'name_fr': 'Produits artisanaux', 'name_en': 'Artisanal Products', 'slug': 'produits-artisanaux', 'image_url': 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=500'},
        {'name_fr': 'Produits de pêcheurs', 'name_en': 'Fishermen Products', 'slug': 'produits-pecheurs', 'image_url': 'https://images.unsplash.com/photo-1534818113099-dbe2b2e80015?w=500'},
        {'name_fr': 'Produits naturels et bio', 'name_en': 'Natural & Organic Products', 'slug': 'produits-naturels-bio', 'image_url': 'https://images.unsplash.com/photo-1543083505-57d7eaa342c4?w=500'},
        {'name_fr': 'Produits transformateurs', 'name_en': 'Processed Products', 'slug': 'produits-transformateurs', 'image_url': 'https://images.unsplash.com/photo-1628088062854-d1870b4553da?w=500'}
    ]
    
    # Clean up old categories first to avoid duplicates
    Category.objects.all().delete()

    for cat_data in categories:
        Category.objects.create(**cat_data)
        
    print("Categories created!")
    
    # 2. Demo Producer
    producer, created = User.objects.get_or_create(
        email='producteur@test.com',
        defaults={
            'username': 'Ferme du Soleil',
            'role': 'producer',
            'producer_name': 'Ferme du Soleil',
            'wilaya': '16 - Alger'
        }
    )
    if created:
        producer.set_password('Nutri123!')
        producer.save()
        print("Demo producer created!")
        
    # 3. Demo Products
    primary_cat = Category.objects.get(slug='produits-primaires')
    artisanal_cat = Category.objects.get(slug='produits-artisanaux')
    
    if not Product.objects.exists():
        Product.objects.create(
            name_fr="Miel de Jujubier (Sidr) Premium",
            name_en="Premium Sidr Honey",
            category=artisanal_cat,
            price=4500.00,
            quantity=50,
            producer=producer,
            description="Le miel de Sidr (Jujubier) est un miel d'exception, récolté de manière artisanale. 100% pur et naturel.",
            image_url="https://images.unsplash.com/photo-1587049352851-8d4e8913478d?w=500"
        )
        Product.objects.create(
            name_fr="Huile d'Olive Vierge Extra Bio",
            name_en="Organic Extra Virgin Olive Oil",
            category=primary_cat,
            price=1200.00,
            quantity=100,
            producer=producer,
            description="Issue de premières pressions à froid, cette huile d'olive vierge extra est certifiée biologique.",
            image_url="https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=500"
        )
        print("Demo products created!")

if __name__ == '__main__':
    seed()
