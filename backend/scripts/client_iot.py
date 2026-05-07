import time
import random
import requests
import json
import uuid

API_URL = "http://127.0.0.1:8000/api"
USERNAME = "iot_device"
PASSWORD = "iotpassword123"

def get_token():
    url = f"{API_URL}/token/"
    data = {
        "username": USERNAME,
        "password": PASSWORD
    }
    try:
        response = requests.post(url, data=data)
        if response.status_code == 200:
            return response.json()['access']
    except requests.exceptions.RequestException:
        pass
    return None

def create_patient(token):
    headers = {"Authorization": f"Bearer {token}", "Content-Type": "application/json"}
    data = {
        "resourceType": "Patient",
        "name": [{"family": "IoT", "given": ["TestPatient"]}],
        "gender": "unknown",
        "birthDate": "2000-01-01"
    }
    response = requests.post(f"{API_URL}/patients/", headers=headers, json=data)
    if response.status_code == 201:
        return response.json()['id']
    elif response.status_code == 200:
        return response.json()['id']
    else:
        print("Failed to create patient:", response.text)
        return None

def send_observation(token, patient_id, obs_type, value, unit):
    headers = {"Authorization": f"Bearer {token}", "Content-Type": "application/json"}
    data = {
        "resourceType": "Observation",
        "status": "final",
        "code": {
            "coding": [
                {
                    "system": "http://loinc.org",
                    "code": obs_type,
                    "display": obs_type
                }
            ]
        },
        "subject": {
            "reference": f"Patient/{patient_id}"
        },
        "effectiveDateTime": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
        "valueQuantity": {
            "value": value,
            "unit": unit,
            "system": "http://unitsofmeasure.org",
            "code": unit
        }
    }
    response = requests.post(f"{API_URL}/observations/", headers=headers, json=data)
    print(f"Observation sent: {obs_type} - {value:.2f} {unit} -> {response.status_code}")

def main():
    print("Starting IoT simulation...")
    token = get_token()
    if not token:
        print(f"Failed to obtain JWT token for user '{USERNAME}'. Please ensure the user exists and the server is running.")
        return

    patient_id = create_patient(token)
    if not patient_id:
        return

    print(f"Using Patient ID: {patient_id}")
    try:
        while True:
            hr = random.uniform(60, 100)
            send_observation(token, patient_id, "8867-4", hr, "beats/min")
            
            temp = random.uniform(36.5, 37.5)
            send_observation(token, patient_id, "8310-5", temp, "Cel")
            
            time.sleep(5)
    except KeyboardInterrupt:
        print("IoT simulation stopped.")

if __name__ == "__main__":
    main()
