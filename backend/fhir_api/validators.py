from fhir.resources.patient import Patient as FHIRPatient
from fhir.resources.observation import Observation as FHIRObservation
from rest_framework.exceptions import ValidationError
from pydantic import ValidationError as PydanticValidationError

def validate_fhir_resource(resource_type, data):
    """
    Validates dictionary data against FHIR specifications using fhir.resources.
    """
    try:
        if resource_type == 'Patient':
            FHIRPatient.model_validate(data)
        elif resource_type == 'Observation':
            FHIRObservation.model_validate(data)
        else:
            raise ValidationError(f"Unsupported resourceType: {resource_type}")
    except PydanticValidationError as e:
        # Format the pydantic errors for a cleaner DRF response
        errors = {}
        for err in e.errors():
            loc = ".".join(str(l) for l in err["loc"])
            errors[loc] = err["msg"]
        raise ValidationError({"FHIR_Validation_Error": errors})
