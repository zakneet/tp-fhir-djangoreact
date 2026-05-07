from rest_framework import viewsets
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework import filters as drf_filters
from django_filters import rest_framework as filters
from drf_spectacular.utils import extend_schema, extend_schema_view, OpenApiParameter

from .models import Patient, Observation
from .serializers import PatientFHIRSerializer, ObservationFHIRSerializer

class PatientFilter(filters.FilterSet):
    class Meta:
        model = Patient
        fields = ['gender', 'family_name']

class ObservationFilter(filters.FilterSet):
    class Meta:
        model = Observation
        fields = ['patient', 'observation_type', 'effective_date', 'value']

@extend_schema_view(
    list=extend_schema(summary="Lister les Patients", description="Récupérer la liste complète des patients enregistrés avec possibilité de filtrage et recherche."),
    retrieve=extend_schema(summary="Détails d'un Patient", description="Récupérer les détails complets d'un patient spécifique via son identifiant (UUID)."),
    create=extend_schema(summary="Créer un Patient", description="Créer un nouveau patient en envoyant un payload JSON conforme à la ressource FHIR Patient."),
    update=extend_schema(summary="Mettre à jour un Patient", description="Remplacer intégralement les données d'un patient existant."),
    partial_update=extend_schema(summary="Mise à jour partielle", description="Modifier certains champs d'un patient existant."),
    destroy=extend_schema(summary="Supprimer un Patient", description="Supprimer définitivement un patient du système.")
)
class PatientViewSet(viewsets.ModelViewSet):
    """
    CRUD for FHIR Patients.
    """
    queryset = Patient.objects.all()
    serializer_class = PatientFHIRSerializer
    permission_classes = [IsAuthenticated]
    filter_backends = (filters.DjangoFilterBackend, drf_filters.SearchFilter)
    filterset_class = PatientFilter
    search_fields = ['family_name', 'given_name']

    @extend_schema(
        parameters=[
            OpenApiParameter(name="date_from", description="Filter by effective date from (YYYY-MM-DD)", required=False, type=str),
            OpenApiParameter(name="date_to", description="Filter by effective date to (YYYY-MM-DD)", required=False, type=str),
        ],
        responses=ObservationFHIRSerializer(many=True)
    )
    @action(detail=True, methods=['get'])
    def observations(self, request, pk=None):
        patient = self.get_object()
        observations = Observation.objects.filter(patient=patient).select_related('patient')

        date_from = request.query_params.get('date_from')
        date_to = request.query_params.get('date_to')

        if date_from:
            observations = observations.filter(effective_date__gte=date_from)
        if date_to:
            observations = observations.filter(effective_date__lte=date_to)

        page = self.paginate_queryset(observations)
        if page is not None:
            serializer = ObservationFHIRSerializer(page, many=True)
            return self.get_paginated_response(serializer.data)

        serializer = ObservationFHIRSerializer(observations, many=True)
        return Response(serializer.data)

@extend_schema_view(
    list=extend_schema(summary="Lister les Observations", description="Récupérer toutes les observations médicales, filtrables par patient, type ou date."),
    retrieve=extend_schema(summary="Détails d'une Observation", description="Récupérer les détails d'une observation spécifique."),
    create=extend_schema(summary="Créer une Observation", description="Enregistrer une nouvelle observation médicale (ex: constantes vitales) au format FHIR."),
    update=extend_schema(summary="Mettre à jour une Observation", description="Remplacer intégralement une observation existante."),
    partial_update=extend_schema(summary="Mise à jour partielle", description="Modifier partiellement une observation."),
    destroy=extend_schema(summary="Supprimer une Observation", description="Supprimer une observation.")
)
class ObservationViewSet(viewsets.ModelViewSet):
    """
    CRUD for FHIR Observations.
    """
    queryset = Observation.objects.select_related('patient').all()
    serializer_class = ObservationFHIRSerializer
    permission_classes = [IsAuthenticated]
    filter_backends = (filters.DjangoFilterBackend, drf_filters.SearchFilter)
    filterset_class = ObservationFilter
    search_fields = ['observation_type', 'patient__family_name']
