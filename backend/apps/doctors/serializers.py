from rest_framework import serializers
from .models import Doctor


class DoctorSerializer(serializers.ModelSerializer):

    class Meta:
        model = Doctor

        fields = [
            "id",
            "name",
            "email",
            "phone",
            "specialization",
            "qualification",
            "experience_years",
            "consultation_fee",
            "available_days",
            "is_available",
            "created_at",
            "updated_at",
        ]

        read_only_fields = [
            "id",
            "created_at",
            "updated_at",
        ]