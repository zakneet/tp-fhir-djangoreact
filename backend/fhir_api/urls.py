from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import PatientViewSet, ObservationViewSet

router = DefaultRouter()
router.register(r'patients', PatientViewSet, basename='patient')
router.register(r'observations', ObservationViewSet, basename='observation')

urlpatterns = [
    path('', include(router.urls)),
]
