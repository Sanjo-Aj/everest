from django.urls import path
from django.contrib.auth import views as auth_views
from . import views

urlpatterns = [
    path("login/", auth_views.LoginView.as_view(template_name="owner_login.html"), name="owner_login"),
    path("", views.owner_dashboard, name="owner_dashboard"),
]
