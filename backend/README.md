# FHIR Medical API

API REST conforme au standard HL7 FHIR construite avec Django REST Framework.

## Architecture du Projet
```
tp-fhir/
├── backend/
│   ├── venv/
│   ├── manage.py
│   ├── requirements.txt
│   ├── config/             # Configuration Django, URLs principales
│   ├── fhir_api/           # Application principale API
│   │   ├── models.py       # Modèles Patient et Observation
│   │   ├── serializers.py  # Serializers FHIR
│   │   ├── validators.py   # Validation stricte fhir.resources
│   │   ├── views.py        # ViewSets (CRUD)
│   │   └── urls.py         # Routes de l'API
│   ├── tests/              # Tests unitaires
│   └── scripts/            # Scripts IoT et Tests Automatisés
└── frontend/               # (Dossier vide, prêt pour React)
```

## Installation

1. Cloner ou naviguer dans le dossier du projet `backend`.
2. Créer et activer l'environnement virtuel :
   ```bash
   python -m venv venv
   # Windows:
   venv\Scripts\activate
   # Linux/Mac:
   source venv/bin/activate
   ```
3. Installer les dépendances :
   ```bash
   pip install -r requirements.txt
   ```
4. Exécuter les migrations :
   ```bash
   python manage.py migrate
   ```
5. Créer un superutilisateur (pour l'admin et l'accès API) :
   ```bash
   python manage.py createsuperuser
   ```

## Lancement

Démarrer le serveur de développement :
```bash
python manage.py runserver
```

## Endpoints et Fonctionnalités

### Swagger UI
Documentation interactive complète disponible à :
- **Swagger Docs :** `http://127.0.0.1:8000/api/docs/`
- **Schema OpenAPI :** `http://127.0.0.1:8000/api/schema/`

### Authentification (JWT)
Toutes les requêtes API nécessitent un token JWT.
- **Obtenir un token :** `POST /api/token/` (nécessite `username` et `password`)
- **Rafraîchir un token :** `POST /api/token/refresh/`

### Ressources FHIR

**Patient** (`/api/patients/`)
- CRUD complet.
- Filtres : `gender`, `family_name`.
- Endpoint personnalisé pour obtenir les observations d'un patient : `/api/patients/{id}/observations/` (Accepte les filtres `date_from` et `date_to`).

**Observation** (`/api/observations/`)
- CRUD complet.
- Filtres : `patient`, `observation_type`, `effective_date`, `value`.

## Exemples de Requêtes (cURL)

**1. Récupérer un Token JWT**
```bash
curl -X POST http://127.0.0.1:8000/api/token/ \
-H "Content-Type: application/json" \
-d '{"username": "admin", "password": "adminpassword"}'
```

**2. Créer un Patient**
```bash
curl -X POST http://127.0.0.1:8000/api/patients/ \
-H "Authorization: Bearer <votre_token>" \
-H "Content-Type: application/json" \
-d '{
    "resourceType": "Patient",
    "name": [{"family": "Dupont", "given": ["Jean"]}],
    "gender": "male",
    "birthDate": "1980-05-15"
}'
```

**3. Récupérer les Observations d'un Patient (Filtré par date)**
```bash
curl -X GET "http://127.0.0.1:8000/api/patients/<uuid>/observations/?date_from=2023-01-01" \
-H "Authorization: Bearer <votre_token>"
```

## Scripts Utilisitaires

- **`scripts/client_iot.py` :** Simule l'envoi de constantes vitales (IoT) en boucle vers l'API. (Nécessite de créer un utilisateur `iot_device` avec le mot de passe `iotpassword123`).
- **`scripts/test_api.py` :** Exécute un test de bout en bout de l'API (Création patient, observation, filtrage).
