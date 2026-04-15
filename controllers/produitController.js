const { Produit } = require('../models');

// GET /api/produits/count?code_societe
exports.getProduitsCount = async (req, res) => {
  try {
    const { code_societe } = req.query;
    if (!code_societe) {
      return res.status(400).json({ message: 'Le code_societe est requis' });
    }

    const total = await Produit.count({ where: { code_societe } });
    res.json({ total });
  } catch (err) {
    console.error('Erreur getProduitsCount:', err);
    res.status(500).json({ message: 'Erreur lors du comptage des produits' });
  }
};

// GET /api/produits?code_societe=S001
exports.getAllProduits = async (req, res) => {
  try {
    const { code_societe } = req.query;
    if (!code_societe) {
      return res.status(400).json({ message: 'Le code_societe est requis' });
    }
    const produits = await Produit.findAll({ where: { code_societe } });
    res.json({ produits });
  } catch (err) {
    console.error('Erreur getAllProduits:', err);
    res.status(500).json({ message: 'Erreur lors du chargement des produits' });
  }
};

// GET /api/produits/:id
exports.getProduitById = async (req, res) => {
  try {
    const produit = await Produit.findByPk(req.params.id);
    if (!produit) return res.status(404).json({ message: 'Produit non trouvé' });
    res.json(produit);
  } catch (err) {
    console.error('Erreur getProduitById:', err);
    res.status(500).json({ message: 'Erreur lors de la récupération du produit' });
  }
};

// POST /api/produits
exports.createProduit = async (req, res) => {
  try {
    const { nom_produit, code_societe } = req.body;
    if (!nom_produit || !code_societe) {
      return res.status(400).json({ message: 'Champs requis manquants (nom_produit, code_societe)' });
    }
    const produit = await Produit.create(req.body);
    res.status(201).json(produit);
  } catch (err) {
    console.error('Erreur createProduit:', err);
    res.status(500).json({ message: 'Erreur lors de la création du produit' });
  }
};

// PUT /api/produits/:id
exports.updateProduit = async (req, res) => {
  try {
    const produit = await Produit.findByPk(req.params.id);
    if (!produit) return res.status(404).json({ message: 'Produit non trouvé' });
    await produit.update(req.body);
    res.json(produit);
  } catch (err) {
    console.error('Erreur updateProduit:', err);
    res.status(500).json({ message: 'Erreur lors de la mise à jour du produit' });
  }
};

// DELETE /api/produits/:id
exports.deleteProduit = async (req, res) => {
  try {
    const produit = await Produit.findByPk(req.params.id);
    if (!produit) return res.status(404).json({ message: 'Produit non trouvé' });
    await produit.destroy();
    res.json({ message: 'Produit supprimé' });
  } catch (err) {
    console.error('Erreur deleteProduit:', err);
    res.status(500).json({ message: 'Erreur lors de la suppression du produit' });
  }
};
