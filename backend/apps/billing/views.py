from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated

from .models import Billing
from .serializers import BillingSerializer


class BillingViewSet(viewsets.ModelViewSet):

    queryset = Billing.objects.select_related(
        "patient",
        "booking"
    ).all().order_by("-created_at")

    serializer_class = BillingSerializer

    permission_classes = [IsAuthenticated]