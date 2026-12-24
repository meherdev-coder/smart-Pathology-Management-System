from django.contrib import admin
from django.urls import path, include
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

    path("api/accounts/", include("apps.accounts.urls")),

    path("api/", include("apps.doctors.urls")),
        path("api/", include("apps.patients.urls")),
        path("api/", include("apps.bookings.urls")),
        path("api/", include("apps.billing.urls")),
        path("api/", include("apps.reports.urls")),
        path("api/", include("apps.results.urls")),

]