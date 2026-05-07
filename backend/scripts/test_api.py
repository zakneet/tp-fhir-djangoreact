import requests
import json
import sys

API_URL = "http://127.0.0.1:8000/api"
USERNAME = "admin"
PASSWORD = "adminpassword"

def run_tests():
    print("--- API TESTS ---")
    
    # 1. Login JWT
    print("\n[1] Testing JWT Login...")
    response = requests.post(f"{API_URL}/token/", data={"username": USERNAME, "password": PASSWORD})
    if response.status_code == 200:
        token = response.json()['access']
        print("SUCCESS: JWT Token obtained.")
    else:
        print(f"FAILED: Could not login. {response.text}")
        return

    headers = {"Authorization": f"Bearer {token}", "Content-Type": "application/json"}

    # 2. Create Patient
    print("\n[2] Testing Patient Creation...")
    patient_data = {
        "resourceType": "Patient",
        "name": [{"family": "Test", "given": ["User"]}],
        "gender": "male",
        "birthDate": "1990-01-01"
    }
    response = requests.post(f"{API_URL}/patients/", headers=headers, json=patient_data)
    if response.status_code == 201:
        patient_id = response.json()['id']
        print(f"SUCCESS: Patient created with ID {patient_id}.")
    else:
        print(f"FAILED: Could not create patient. {response.text}")
        return

    # 3. Create Observation
    print("\n[3] Testing Observation Creation...")
    obs_data = {
        "resourceType": "Observation",
        "status": "final",
        "code": {
            "coding": [{"system": "http://loinc.org", "code": "8867-4", "display": "Heart rate"}]
        },
        "subject": {
            "reference": f"Patient/{patient_id}"
        },
        "effectiveDateTime": "2023-10-01T12:00:00Z",
        "valueQuantity": {
            "value": 75,
            "unit": "beats/min"
        }
    }
    response = requests.post(f"{API_URL}/observations/", headers=headers, json=obs_data)
    if response.status_code == 201:
        print("SUCCESS: Observation created.")
    else:
        print(f"FAILED: Could not create observation. {response.text}")

    # 4. Filtering
    print("\n[4] Testing Filtering (Patient gender)...")
    response = requests.get(f"{API_URL}/patients/?gender=male", headers=headers)
    if response.status_code == 200:
        print(f"SUCCESS: Filtering worked. Found {len(response.json()['results'])} male patients.")
    else:
        print(f"FAILED: Filtering failed. {response.text}")

    # 5. API Docs
    print("\n[5] Testing API Docs accessibility...")
    response = requests.get(f"{API_URL}/schema/")
    if response.status_code == 200:
        print("SUCCESS: Swagger Schema reachable.")
    else:
        print("FAILED: Swagger Schema not reachable.")

if __name__ == "__main__":
    print("Ensure the server is running and you have a user admin/adminpassword")
    run_tests()
