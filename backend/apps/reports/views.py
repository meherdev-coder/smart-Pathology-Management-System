
from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated

from .models import Report
from .serializers import ReportSerializer


class ReportViewSet(viewsets.ModelViewSet):

    queryset = Report.objects.select_related(
        "patient",
        "booking"
    ).all()

    serializer_class = ReportSerializer
    permission_classes = [IsAuthenticated]
