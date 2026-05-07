from django.test import TestCase
from fhir_api.models import Patient, Observation
from datetime import date
from django.utils import timezone

class PatientModelTest(TestCase):
    def test_patient_creation(self):
        patient = Patient.objects.create(
            family_name="Doe",
            given_name="John",
            gender="male",
            birth_date=date(1990, 1, 1)
        )
        self.assertEqual(patient.family_name, "Doe")
        self.assertIsNotNone(patient.identifier)
        self.assertEqual(str(patient), f"Doe John ({patient.identifier})")

class ObservationModelTest(TestCase):
    def test_observation_creation(self):
        patient = Patient.objects.create(
            family_name="Doe",
            given_name="John",
            gender="male",
            birth_date=date(1990, 1, 1)
        )
        observation = Observation.objects.create(
            patient=patient,
            observation_type="8867-4",
            value=80.0,
            unit="beats/min",
            effective_date=timezone.now()
        )
        self.assertEqual(observation.observation_type, "8867-4")
