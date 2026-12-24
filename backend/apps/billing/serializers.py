from rest_framework import serializers
from .models import Billing


class BillingSerializer(serializers.ModelSerializer):

    patient_name = serializers.CharField(
        source="patient.name",
        read_only=True
    )

    class Meta:
        model = Billing

        fields = [
            "id",
            "patient",
            "patient_name",
            "booking",
            "invoice_number",
            "test_charge",
            "discount",
            "total_amount",
            "payment_method",
            "payment_status",
            "created_at",
            "updated_at",
        ]

        read_only_fields = [
            "id",
            "created_at",
            "updated_at",
        ]

    def validate(self, attrs):
        test_charge = attrs.get(
            "test_charge",
            getattr(self.instance, "test_charge", 0)
        )

        discount = attrs.get(
            "discount",
            getattr(self.instance, "discount", 0)
        )

        if discount > test_charge:
            raise serializers.ValidationError(
                "Discount cannot exceed test charge."
            )

        attrs["total_amount"] = test_charge - discount

        return attrs