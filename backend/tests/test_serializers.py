from django.test import TestCase
from fhir_api.serializers import PatientFHIRSerializer, ObservationFHIRSerializer
from fhir_api.models import Patient, Observation
from datetime import date
from django.utils import timezone

class SerializerTest(TestCase):
    def test_patient_serialization(self):
        patient = Patient.objects.create(
            family_name="Doe",
            given_name="John",
            gender="male",
            birth_date=date(1990, 1, 1)
        )
        serializer = PatientFHIRSerializer(patient)
        data = serializer.data
        self.assertEqual(data['resourceType'], 'Patient')
        self.assertEqual(data['name'][0]['family'], 'Doe')
        self.assertEqual(data['name'][0]['given'][0], 'John')

    def test_patient_deserialization(self):
        data = {
            "resourceType": "Patient",
            "name": [
                {
                    "family": "Smith",
                    "given": ["Alice"]
                }
            ],
            "gender": "female",
            "birthDate": "1985-05-05"
        }
        serializer = PatientFHIRSerializer(data=data)
        self.assertTrue(serializer.is_valid(), serializer.errors)
        patient = serializer.save()
        self.assertEqual(patient.family_name, "Smith")
        self.assertEqual(patient.given_name, "Alice")
        self.assertEqual(patient.gender, "female")
