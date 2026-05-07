# FHIR Medical API - Frontend React Dashboard

Ce frontend a été généré pour fournir une interface professionnelle, moderne et responsive pour la gestion des dossiers médicaux au standard **HL7 FHIR**, communiquant avec le backend Django REST Framework.

## 🚀 Stack Technique

*   **Framework** : React 18 avec Vite
*   **UI/UX** : Material UI (MUI v5)
*   **Animations** : Framer Motion (Glassmorphism, Page Transitions)
*   **Data Viz** : Recharts
*   **Formulaires** : React Hook Form
*   **Routage** : React Router DOM v6
*   **Appels API** : Axios avec Intercepteurs JWT

## 📂 Architecture des Dossiers

```
src/
├── api/          # Configuration Axios et Intercepteurs JWT
├── components/   # Composants réutilisables (Sidebar, Navbar, Loader)
├── contexts/     # Gestion d'état global (AuthContext, ThemeContext)
├── layouts/      # Agencement principal (MainLayout)
├── pages/        # Vues de l'application (Login, Dashboard, Patients)
├── services/     # Fonctions d'appels API (auth, patients, observations)
└── utils/        # Fonctions utilitaires
```

## 🛠️ Installation et Démarrage

1. Assurez-vous d'avoir démarré le serveur backend Django sur `http://localhost:8000`.
2. Installez les dépendances :
   ```bash
   npm install
   ```
3. Démarrez le serveur de développement :
   ```bash
   npm run dev
   ```
4. L'application est accessible sur `http://localhost:5173`.

## 🔐 Authentification (JWT)

Le frontend utilise des intercepteurs Axios pour attacher automatiquement le token `access` à chaque requête. Si le token expire (401), le `refresh_token` est automatiquement utilisé en arrière-plan pour obtenir un nouveau token sans déconnecter l'utilisateur.

## 🎨 Design System

*   **Mode Sombre/Clair** intégré via Context API.
*   **Typographie** : Inter (Google Fonts)
*   **Composants** : Effets de survol animés, ombres douces et transitions fluides pour une expérience "premium" digne d'un véritable logiciel hospitalier.
