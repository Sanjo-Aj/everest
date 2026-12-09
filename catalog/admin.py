from django.contrib import admin
from .models import Accessory

@admin.register(Accessory)
class AccessoryAdmin(admin.ModelAdmin):
    list_display = ("name", "category", "price", "is_visible", "updated_at")
    list_filter = ("category", "is_visible")
    search_fields = ("name", "description")
    list_editable = ("is_visible",)
    readonly_fields = ("created_at", "updated_at")
    fieldsets = (
        ("Product details", {"fields": ("name", "category", "price", "description")}),
        ("Product image", {"fields": ("image", "image_url")}),
        ("Website visibility", {"fields": ("is_visible",)}),
        ("Timestamps", {"fields": ("created_at", "updated_at")}),
    )
