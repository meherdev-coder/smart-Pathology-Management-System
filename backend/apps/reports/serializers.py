
from rest_framework import serializers
from .models import Report


class ReportSerializer(serializers.ModelSerializer):

    patient_name = serializers.CharField(
        source="patient.name",
        read_only=True
    )

    class Meta:
        model = Report

        fields = [
            "id",
            "patient",
            "patient_name",
            "booking",
            "report_number",
            "title",
            "findings",
            "conclusion",
            "report_date",
            "status",
            "created_at",
            "updated_at",
        ]

        read_only_fields = [
            "id",
            "report_date",
            "created_at",
            "updated_at",
        ]
