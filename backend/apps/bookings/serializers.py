from rest_framework import serializers
from .models import Booking


class BookingSerializer(serializers.ModelSerializer):

    patient_name = serializers.CharField(
        source="patient.name",
        read_only=True
    )

    doctor_name = serializers.CharField(
        source="doctor.name",
        read_only=True,
        allow_null=True
    )

    class Meta:
        model = Booking

        fields = [
            "id",
            "patient",
            "patient_name",
            "doctor",
            "doctor_name",
            "test_name",
            "booking_date",
            "booking_time",
            "status",
            "notes",
            "created_at",
            "updated_at",
        ]

        read_only_fields = [
            "id",
            "created_at",
            "updated_at",
        ]