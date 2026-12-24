from django.db import models


class Doctor(models.Model):

    SPECIALIZATION_CHOICES = [
        ("cardiology", "Cardiology"),
        ("dermatology", "Dermatology"),
        ("neurology", "Neurology"),
        ("orthopedics", "Orthopedics"),
        ("gynecology", "Gynecology"),
        ("pediatrics", "Pediatrics"),
        ("medicine", "Medicine"),
        ("other", "Other"),
    ]

    name = models.CharField(max_length=150)

    email = models.EmailField(unique=True)

    phone = models.CharField(max_length=20)

    specialization = models.CharField(
        max_length=50,
        choices=SPECIALIZATION_CHOICES
    )

    qualification = models.CharField(max_length=200)

    experience_years = models.PositiveIntegerField(default=0)

    consultation_fee = models.DecimalField(
        max_digits=10,
        decimal_places=2
    )

    available_days = models.CharField(
        max_length=200,
        blank=True
    )

    is_available = models.BooleanField(default=True)

    created_at = models.DateTimeField(auto_now_add=True)

    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.name