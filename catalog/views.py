from django.http import JsonResponse
from django.shortcuts import render
from django.contrib.auth.decorators import login_required
from .models import Accessory

def home(request):
    return render(request, "home.html")

def accessories_api(request):
    items = Accessory.objects.filter(is_visible=True)
    data = [{
        "id": item.pk,
        "name": item.name,
        "category": item.category,
        "price": item.price or "Enquire for Price",
        "description": item.description,
        "image": item.image.url if item.image else item.image_url,
    } for item in items]
    return JsonResponse({"items": data})

@login_required
def owner_dashboard(request):
    return render(request, "owner_dashboard.html", {
        "total": Accessory.objects.count(),
        "visible": Accessory.objects.filter(is_visible=True).count(),
    })
