const express = require('express');
const router = express.Router();
const produitController = require('../controllers/produitController');

// Liste des produits (GET /api/produits?code_societe=xxx)
router.get('/', produitController.getAllProduits);

// Un produit par id (GET /api/produits/:id)
router.get('/:id', produitController.getProduitById);

// Créer un produit (POST /api/produits)
router.post('/', produitController.createProduit);

// Modifier un produit (PUT /api/produits/:id)
router.put('/:id', produitController.updateProduit);

// Supprimer un produit (DELETE /api/produits/:id)
router.delete('/:id', produitController.deleteProduit);

module.exports = router;
