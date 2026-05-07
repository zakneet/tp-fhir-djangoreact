from rest_framework.test import APITestCase
from django.urls import reverse
from rest_framework import status
from fhir_api.models import Patient
from django.contrib.auth.models import User
from datetime import date

class ViewTest(APITestCase):
    def setUp(self):
        self.user = User.objects.create_user(username='testuser', password='testpassword')
        response = self.client.post(reverse('token_obtain_pair'), {'username': 'testuser', 'password': 'testpassword'})
        self.token = response.data['access']
        self.client.credentials(HTTP_AUTHORIZATION='Bearer ' + self.token)
        
    def test_create_patient(self):
        url = reverse('patient-list')
        data = {
            "resourceType": "Patient",
            "name": [
                {
                    "family": "Bond",
                    "given": ["James"]
                }
            ],
            "gender": "male",
            "birthDate": "1970-01-01"
        }
        response = self.client.post(url, data, format='json')
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(Patient.objects.count(), 1)
        self.assertEqual(Patient.objects.get().family_name, 'Bond')
