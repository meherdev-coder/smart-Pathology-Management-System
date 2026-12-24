
from django.db import models
from apps.patients.models import Patient
from apps.bookings.models import Booking


class Report(models.Model):

    STATUS_CHOICES = [
        ("draft", "Draft"),
        ("finalized", "Finalized"),
    ]

    patient = models.ForeignKey(
        Patient,
        on_delete=models.CASCADE,
        related_name="reports"
    )

    booking = models.ForeignKey(
        Booking,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="reports"
    )

    report_number = models.CharField(
        max_length=50,
        unique=True
    )

    title = models.CharField(max_length=200)

    findings = models.TextField(blank=True)

    conclusion = models.TextField(blank=True)

    report_date = models.DateField(auto_now_add=True)

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default="draft"
    )

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.report_number
