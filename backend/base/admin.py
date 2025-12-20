from django.contrib import admin
from .models import Product

@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ('id', 'name', 'price', 'countInStock', 'rating', 'numReviews')
    search_fields = ('name', 'brand', 'description')
    list_filter = ('brand',)
