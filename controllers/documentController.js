const db = require('../models');
const { Op } = require('sequelize');

const Document = db.Document;
const Client = db.Client;
const LigneDocument = db.LigneDocument;
const Produit = db.Produit;

// GET /api/documents/count?code_societe=S001
exports.getDocumentsCount = async (req, res) => {
  try {
    const { code_societe } = req.query;
    if (!code_societe) {
      return res.status(400).json({ message: 'Le code_societe est requis' });
    }
    const total = await Document.count({ where: { code_societe } });
    res.json({ total });
  } catch (err) {
    console.error('Erreur getDocumentsCount:', err);
    res.status(500).json({ message: 'Erreur lors du comptage des documents' });
  }
};

// GET /api/documents?code_societe=S001&type_document=&search=
exports.getAllDocuments = async (req, res) => {
  try {
    const { code_societe, type_document, search } = req.query;
    
    if (!code_societe) {
      return res.status(400).json({ message: 'Le code_societe est requis' });
    }

    let whereClause = { code_societe };
    
    if (type_document && type_document.trim() !== '') {
      whereClause.type_document = type_document;
    }

    let includeClause = [
      {
        model: Client,
        attributes: ['code_client', 'nom', 'email', 'tel', 'adresse']
      },
      {
        model: LigneDocument,
        include: [
          {
            model: Produit,
            attributes: ['code_produit', 'nom_produit', 'prix']
          }
        ]
      }
    ];

    if (search && search.trim() !== '') {
      includeClause[0].where = {
        nom: {
          [Op.like]: `%${search}%`
        }
      };
    }

    const documents = await Document.findAll({
      where: whereClause,
      include: includeClause,
      order: [['date_creation', 'DESC']]
    });

    res.json(documents);
  } catch (err) {
    console.error('Erreur getAllDocuments:', err);
    res.status(500).json({ message: 'Erreur lors du chargement des documents' });
  }
};

// GET /api/documents/types
exports.getDocumentTypes = async (req, res) => {
  try {
    const types = ['FACTURE', 'DEVIS', 'BON_LIVRAISON', 'AVOIR', 'COMMANDE'];
    res.json(types);
  } catch (err) {
    console.error('Erreur getDocumentTypes:', err);
    res.status(500).json({ message: 'Erreur lors du chargement des types de documents' });
  }
};

// POST /api/documents
exports.createDocument = async (req, res) => {
  try {
    const {
      type_document,
      date_creation,
      code_client,
      montant_total,
      code_societe
    } = req.body;

    const document = await Document.create({
      type_document,
      date_creation,
      code_client,
      montant_total,
      code_societe
    });

    res.status(201).json(document);
  } catch (err) {
    console.error('Erreur createDocument:', err);
    res.status(500).json({ message: 'Erreur lors de la création du document' });
  }
};

// PUT /api/documents/:id
exports.updateDocument = async (req, res) => {
  try {
    const documentId = req.params.id;
    const {
      type_document,
      date_creation,
      code_client,
      montant_total,
      code_societe
    } = req.body;

    const document = await Document.findByPk(documentId);
    if (!document) {
      return res.status(404).json({ message: 'Document non trouvé' });
    }

    await document.update({
      type_document,
      date_creation,
      code_client,
      montant_total,
      code_societe
    });

    res.json(document);
  } catch (err) {
    console.error('Erreur updateDocument:', err);
    res.status(500).json({ message: 'Erreur lors de la mise à jour du document' });
  }
};

// DELETE /api/documents/:id
exports.deleteDocument = async (req, res) => {
  try {
    const documentId = req.params.id;

    const document = await Document.findByPk(documentId);
    if (!document) {
      return res.status(404).json({ message: 'Document non trouvé' });
    }

    await document.destroy();
    res.json({ message: 'Document supprimé avec succès' });
  } catch (err) {
    console.error('Erreur deleteDocument:', err);
    res.status(500).json({ message: 'Erreur lors de la suppression du document' });
  }
};
