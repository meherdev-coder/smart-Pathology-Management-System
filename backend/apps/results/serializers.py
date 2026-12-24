
from rest_framework import serializers
from .models import Result


class ResultSerializer(serializers.ModelSerializer):

    patient_name = serializers.CharField(
        source="patient.name",
        read_only=True
    )

    class Meta:
        model = Result

        fields = [
            "id",
            "patient",
            "patient_name",
            "booking",
            "result_number",
            "test_name",
            "result_value",
            "reference_range",
            "unit",
            "remarks",
            "result_date",
            "status",
            "created_at",
            "updated_at",
        ]

        read_only_fields = [
            "id",
            "result_date",
            "created_at",
            "updated_at",
        ]
