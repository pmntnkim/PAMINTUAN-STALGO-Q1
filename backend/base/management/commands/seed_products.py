from django.core.management.base import BaseCommand
from base.models import Product
from base.products import products

class Command(BaseCommand):
    help = 'Seed initial products from base/products.py into the database'

    def handle(self, *args, **options):
        created = 0
        for p in products:
            obj, was_created = Product.objects.update_or_create(
                id=int(p['_id']),
                defaults={
                    'name': p['name'],
                    'image': p.get('image'),
                    'brand': p.get('brand'),
                    'description': p.get('description', ''),
                    'price': p.get('price', 0),
                    'countInStock': p.get('countInStock', 0),
                    'rating': p.get('rating', 0),
                    'numReviews': p.get('numReviews', 0),
                }
            )
            created += 1 if was_created else 0
        self.stdout.write(self.style.SUCCESS(f'Seeded {len(products)} products, created {created}'))
