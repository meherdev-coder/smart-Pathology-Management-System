
from django.db import models
from apps.patients.models import Patient
from apps.bookings.models import Booking


class Result(models.Model):

    STATUS_CHOICES = [
        ("pending", "Pending"),
        ("completed", "Completed"),
        ("verified", "Verified"),
    ]

    patient = models.ForeignKey(
        Patient,
        on_delete=models.CASCADE,
        related_name="results"
    )

    booking = models.ForeignKey(
        Booking,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="results"
    )

    result_number = models.CharField(
        max_length=50,
        unique=True
    )

    test_name = models.CharField(max_length=200)

    result_value = models.TextField(blank=True)

    reference_range = models.CharField(
        max_length=200,
        blank=True
    )

    unit = models.CharField(
        max_length=50,
        blank=True
    )

    remarks = models.TextField(blank=True)

    result_date = models.DateField(auto_now_add=True)

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default="pending"
    )

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.result_number
