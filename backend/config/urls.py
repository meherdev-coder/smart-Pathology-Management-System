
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

    # Accounts
    path("api/accounts/", include("apps.accounts.urls")),

    # Doctors
    path("api/", include("apps.doctors.urls")),

    # Patients
    path("api/", include("apps.patients.urls")),

    # Bookings
    path("api/", include("apps.bookings.urls")),

    # Billing
    path("api/", include("apps.billing.urls")),

    # Reports
    path("api/", include("apps.reports.urls")),

    # Results
    path("api/", include("apps.results.urls")),
]
