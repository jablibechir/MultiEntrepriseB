const express = require('express');
const router = express.Router();
const documentController = require('../controllers/documentController');

// Route pour récupérer le count des documents
router.get('/count', documentController.getDocumentsCount);

// Route pour récupérer tous les documents
router.get('/', documentController.getAllDocuments);

// Route pour récupérer les types de documents
router.get('/types', documentController.getDocumentTypes);

// Route pour créer un nouveau document
router.post('/', documentController.createDocument);

// Route pour mettre à jour un document
router.put('/:id', documentController.updateDocument);

// Route pour supprimer un document
router.delete('/:id', documentController.deleteDocument);

module.exports = router;
