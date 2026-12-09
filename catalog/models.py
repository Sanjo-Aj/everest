from django.db import models

class Accessory(models.Model):
    CATEGORY_CHOICES = [
        ("Accessories", "Accessories"),
        ("Spare Parts", "Spare Parts"),
        ("Interior & Exterior", "Interior & Exterior"),
        ("Lighting & Audio", "Lighting & Audio"),
        ("Other", "Other"),
    ]
    name = models.CharField(max_length=180)
    category = models.CharField(max_length=60, choices=CATEGORY_CHOICES, default="Accessories")
    price = models.CharField(max_length=80, blank=True, default="Enquire for Price")
    description = models.TextField(blank=True)
    image = models.ImageField(upload_to="accessories/", blank=True)
    image_url = models.URLField(blank=True, help_text="Optional: use a hosted image URL instead of uploading.")
    is_visible = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-created_at"]
    def __str__(self):
        return self.name
