import uuid
from django.db import models

class Patient(models.Model):
    GENDER_CHOICES = [
        ('male', 'Male'),
        ('female', 'Female'),
        ('other', 'Other'),
        ('unknown', 'Unknown'),
    ]

    identifier = models.UUIDField(default=uuid.uuid4, editable=False, unique=True, db_index=True)
    family_name = models.CharField(max_length=255)
    given_name = models.CharField(max_length=255)
    gender = models.CharField(max_length=10, choices=GENDER_CHOICES)
    birth_date = models.DateField()
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']
        indexes = [
            models.Index(fields=['family_name', 'given_name']),
            models.Index(fields=['identifier']),
        ]

    def __str__(self):
        return f"{self.family_name} {self.given_name} ({self.identifier})"


class Observation(models.Model):
    patient = models.ForeignKey(Patient, on_delete=models.CASCADE, related_name='observations')
    observation_type = models.CharField(max_length=255) # LOINC code or similar
    value = models.FloatField()
    unit = models.CharField(max_length=50)
    effective_date = models.DateTimeField()
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-effective_date']
        indexes = [
            models.Index(fields=['patient', 'observation_type']),
            models.Index(fields=['effective_date']),
        ]

    def __str__(self):
        return f"{self.observation_type} - {self.value} {self.unit} ({self.patient})"
