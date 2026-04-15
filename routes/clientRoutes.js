const express = require('express');
const router = express.Router();
const clientController = require('../controllers/clientController');

// Liste des clients (GET /api/clients?code_societe=xxx)
router.get('/', clientController.getAllClients);

// Un client par id (GET /api/clients/:id)
router.get('/:id', clientController.getClientById);

// Créer un client (POST /api/clients)
router.post('/', clientController.createClient);

// Modifier un client (PUT /api/clients/:id)
router.put('/:id', clientController.updateClient);

// Supprimer un client (DELETE /api/clients/:id)
router.delete('/:id', clientController.deleteClient);

module.exports = router;
