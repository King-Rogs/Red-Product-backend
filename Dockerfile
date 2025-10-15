# Dockerfile pour le backend Node.js
FROM node:18-alpine

WORKDIR /app

# Copier les fichiers de configuration
COPY package*.json ./

# Installer les dépendances
RUN npm ci --only=production

# Copier le code source
COPY src/ ./src/

# Exposer le port 3001
EXPOSE 3001

# Démarrer l'application
CMD ["npm", "start"]
