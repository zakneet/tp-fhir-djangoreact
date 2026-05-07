import uuid
from rest_framework import serializers
from .models import Patient, Observation
from .validators import validate_fhir_resource

class PatientFHIRSerializer(serializers.ModelSerializer):
    class Meta:
        model = Patient
        fields = '__all__'
        
    def to_representation(self, instance):
        # Convert Django Patient to FHIR Patient format
        return {
            "resourceType": "Patient",
            "id": str(instance.identifier),
            "name": [
                {
                    "family": instance.family_name,
                    "given": [instance.given_name]
                }
            ],
            "gender": instance.gender,
            "birthDate": instance.birth_date.isoformat() if instance.birth_date else None,
        }

    def to_internal_value(self, data):
        # Support simple DRF payload (e.g. from Swagger HTML forms)
        if 'family_name' in data and 'gender' in data:
            return super().to_internal_value(data)

        # Handle FHIR payload
        data_dict = data.copy() if hasattr(data, 'copy') else dict(data)
        if "resourceType" not in data_dict:
            data_dict["resourceType"] = "Patient"

        if data_dict.get("resourceType") != "Patient":
            raise serializers.ValidationError({"resourceType": "Must be 'Patient'"})
        
        # Strict validation against FHIR schema using fhir.resources
        validate_fhir_resource('Patient', data_dict)

        # Map FHIR fields to Django fields
        name_list = data_dict.get("name", [{}])
        first_name_obj = name_list[0] if name_list else {}
        
        internal_data = {
            "family_name": first_name_obj.get("family", ""),
            "given_name": first_name_obj.get("given", [""])[0] if first_name_obj.get("given") else "",
            "gender": data_dict.get("gender", "unknown"),
            "birth_date": data_dict.get("birthDate"),
        }
        
        if "id" in data_dict:
            try:
                internal_data["identifier"] = uuid.UUID(data_dict["id"])
            except ValueError:
                pass

        # Call super to handle core ModelSerializer validation (like max_length)
        return super().to_internal_value(internal_data)


class ObservationFHIRSerializer(serializers.ModelSerializer):
    class Meta:
        model = Observation
        fields = '__all__'

    def to_representation(self, instance):
        return {
            "resourceType": "Observation",
            "id": str(instance.id),
            "status": "final", # FHIR requirement
            "code": {
                "coding": [
                    {
                        "system": "http://loinc.org",
                        "code": instance.observation_type,
                        "display": instance.observation_type
                    }
                ]
            },
            "subject": {
                "reference": f"Patient/{instance.patient.identifier}"
            },
            "effectiveDateTime": instance.effective_date.isoformat() if instance.effective_date else None,
            "valueQuantity": {
                "value": instance.value,
                "unit": instance.unit,
                "system": "http://unitsofmeasure.org",
                "code": instance.unit
            }
        }

    def to_internal_value(self, data):
        # Support simple DRF payload (e.g. from Swagger HTML forms)
        if 'patient' in data and 'observation_type' in data:
            return super().to_internal_value(data)

        # Handle FHIR payload
        data_dict = data.copy() if hasattr(data, 'copy') else dict(data)
        if "resourceType" not in data_dict:
            data_dict["resourceType"] = "Observation"

        if data_dict.get("resourceType") != "Observation":
            raise serializers.ValidationError({"resourceType": "Must be 'Observation'"})
            
        validate_fhir_resource('Observation', data_dict)

        try:
            patient_ref = data_dict.get("subject", {}).get("reference", "")
            if not patient_ref.startswith("Patient/"):
                raise serializers.ValidationError({"subject": "Must be a Reference to a Patient (e.g., 'Patient/uuid')"})
            
            patient_id = patient_ref.split("/")[1]
            patient = Patient.objects.get(identifier=patient_id)
        except Patient.DoesNotExist:
            raise serializers.ValidationError({"subject": f"Patient {patient_id} not found."})
        except IndexError:
            raise serializers.ValidationError({"subject": "Invalid reference format."})

        # code -> observation_type mapping
        coding = data_dict.get("code", {}).get("coding", [{}])
        obs_type = coding[0].get("code", "unknown") if coding else "unknown"

        # valueQuantity mapping
        vq = data_dict.get("valueQuantity", {})
        
        internal_data = {
            "patient": patient.id,
            "observation_type": obs_type,
            "value": vq.get("value"),
            "unit": vq.get("unit"),
            "effective_date": data_dict.get("effectiveDateTime"),
        }
        
        return super().to_internal_value(internal_data)
