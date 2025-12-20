from django.shortcuts import render
from rest_framework.response import Response 
from rest_framework.decorators import api_view
from .models import Product
from .serializers import ProductSerializer 

@api_view(['GET'])
def getRoutes(request):
    routes = [
        '/api/',                 # API Routes listing
        '/api/products/',        # List
        '/api/products/<id>/',   # Detail
    ]
    return Response(routes) 

@api_view(['GET'])
def getProducts(request):
    qs = Product.objects.all().order_by('id')
    serializer = ProductSerializer(qs, many=True)
    return Response(serializer.data)

@api_view(['GET'])
def getProduct(request, pk):
    try:
        product = Product.objects.get(pk=pk)
    except Product.DoesNotExist:
        return Response({'detail': 'Not found'}, status=404)
    serializer = ProductSerializer(product, many=False)
    return Response(serializer.data)
