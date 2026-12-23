
from django.contrib import admin
from django.urls import path
from django.http import JsonResponse


def home(request):
    return JsonResponse({
        "project": "SmartPath Pathology Management System",
        "status": "Backend Running Successfully",
        "message": "Welcome to SmartPath API"
    })


urlpatterns = [
    path("admin/", admin.site.urls),
    path("", home, name="home"),
]
