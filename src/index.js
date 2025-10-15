/**
 * SERVEUR BACKEND RED PRODUCT
 * ===========================
 * API REST pour la gestion des hôtels
 * 
 * Endpoints:
 * - GET /api/health - Vérification de santé
 * - GET /api/hotels - Liste des hôtels
 * - POST /api/hotels - Créer un hôtel
 * - PUT /api/hotels/:id - Modifier un hôtel
 * - DELETE /api/hotels/:id - Supprimer un hôtel
 * - GET /api/profile - Profil utilisateur
 * - PUT /api/profile - Modifier le profil
 */

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 10000;

// Middleware de sécurité
app.use(helmet());

// Configuration CORS
const corsOptions = {
  origin: process.env.CORS_ORIGIN || 'http://localhost:8080',
  credentials: true,
  optionsSuccessStatus: 200
};
app.use(cors(corsOptions));

// Middleware pour parser JSON
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Route de santé
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    service: 'RED PRODUCT Backend API'
  });
});

// Route de base
app.get('/', (req, res) => {
  res.json({ 
    message: 'RED PRODUCT Backend API',
    version: '1.0.0',
    endpoints: [
      'GET /api/health',
      'GET /api/hotels',
      'POST /api/hotels',
      'PUT /api/hotels/:id',
      'DELETE /api/hotels/:id',
      'GET /api/profile',
      'PUT /api/profile'
    ]
  });
});

// Routes API (à implémenter selon les besoins)
app.get('/api/hotels', (req, res) => {
  res.json({ message: 'Hotels endpoint - to be implemented' });
});

app.post('/api/hotels', (req, res) => {
  res.json({ message: 'Create hotel endpoint - to be implemented' });
});

app.put('/api/hotels/:id', (req, res) => {
  res.json({ message: 'Update hotel endpoint - to be implemented' });
});

app.delete('/api/hotels/:id', (req, res) => {
  res.json({ message: 'Delete hotel endpoint - to be implemented' });
});

app.get('/api/profile', (req, res) => {
  res.json({ message: 'Profile endpoint - to be implemented' });
});

app.put('/api/profile', (req, res) => {
  res.json({ message: 'Update profile endpoint - to be implemented' });
});

// Gestion des erreurs 404
app.use('*', (req, res) => {
  res.status(404).json({ 
    error: 'Endpoint not found',
    path: req.originalUrl,
    method: req.method
  });
});

// Gestion des erreurs globales
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({ 
    error: 'Internal server error',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong'
  });
});

// Démarrage du serveur
app.listen(PORT, () => {
  console.log(`🚀 RED PRODUCT Backend API running on port ${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
});

module.exports = app;