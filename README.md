# RED Hotel Backend API

API backend pour le système de gestion d'hôtels RED Product.

## Fonctionnalités

- Authentification utilisateur via Supabase
- CRUD des hôtels
- Gestion des profils utilisateur
- Sécurité avec rate limiting et CORS
- Logging des requêtes

## Installation

1. Installer les dépendances :
   ```bash
   npm install
   ```

2. Configurer les variables d'environnement :
   ```bash
   cp .env.example .env
   ```
   Puis modifier le fichier `.env` avec vos valeurs.

3. Démarrer le serveur :
   ```bash
   # Développement
   npm run dev
   
   # Production
   npm start
   ```

## API Endpoints

### Authentification
- Toutes les routes (sauf `/health`) nécessitent un token d'authentification dans le header `Authorization: Bearer <token>`

### Hôtels
- `GET /api/hotels` - Liste des hôtels de l'utilisateur
- `POST /api/hotels` - Créer un nouvel hôtel
- `PUT /api/hotels/:id` - Modifier un hôtel
- `DELETE /api/hotels/:id` - Supprimer un hôtel

### Profil
- `GET /api/profile` - Récupérer le profil utilisateur
- `PUT /api/profile` - Modifier le profil utilisateur

### Santé
- `GET /health` - Vérifier l'état du serveur

## Structure

```
backend/
├── src/
│   └── index.js          # Point d'entrée principal
├── package.json          # Dépendances et scripts
├── .env.example         # Variables d'environnement exemple
└── README.md            # Documentation
```

## Déploiement

Le backend peut être déployé sur :
- Heroku
- Railway
- DigitalOcean
- AWS
- Vercel (avec limitations)

Assurez-vous de configurer les variables d'environnement sur votre plateforme de déploiement.
