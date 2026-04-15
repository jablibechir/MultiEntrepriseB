const { Client } = require('../models');

// GET /api/clients/count?code_societe
exports.getClientsCount = async (req, res) => {
  try {
    const { code_societe } = req.query;
    if (!code_societe) {
      return res.status(400).json({ message: 'Le code_societe est requis' });
    }

    const total = await Client.count({ where: { code_societe } });
    res.json({ total });
  } catch (err) {
    console.error('Erreur getClientsCount:', err);
    res.status(500).json({ message: 'Erreur lors du comptage des clients' });
  }
};

// GET /api/clients?code_societe=S001
exports.getAllClients = async (req, res) => {
  try {
    const { code_societe } = req.query;
    if (!code_societe) {
      return res.status(400).json({ message: 'Le code_societe est requis' });
    }

    const clients = await Client.findAll({ where: { code_societe } });
    res.json({ clients });
  } catch (err) {
    console.error('Erreur getAllClients:', err);
    res.status(500).json({ message: 'Erreur lors du chargement des clients' });
  }
};

// GET /api/clients/:id
exports.getClientById = async (req, res) => {
  try {
    const client = await Client.findByPk(req.params.id);
    if (!client) return res.status(404).json({ message: 'Client non trouvé' });
    res.json(client);
  } catch (err) {
    console.error('Erreur getClientById:', err);
    res.status(500).json({ message: 'Erreur lors de la récupération du client' });
  }
};

// POST /api/clients
exports.createClient = async (req, res) => {
  try {
    const { nom, code_societe } = req.body;
    if (!nom || !code_societe) {
      return res.status(400).json({ message: 'Champs obligatoires manquants (nom, code_societe)' });
    }

    const client = await Client.create(req.body);
    res.status(201).json(client);
  } catch (err) {
    console.error('Erreur createClient:', err);
    res.status(500).json({ message: 'Erreur lors de la création du client' });
  }
};

// PUT /api/clients/:id
exports.updateClient = async (req, res) => {
  try {
    const client = await Client.findByPk(req.params.id);
    if (!client) return res.status(404).json({ message: 'Client non trouvé' });

    await client.update(req.body);
    res.json(client);
  } catch (err) {
    console.error('Erreur updateClient:', err);
    res.status(500).json({ message: 'Erreur lors de la mise à jour du client' });
  }
};

// DELETE /api/clients/:id
exports.deleteClient = async (req, res) => {
  try {
    const client = await Client.findByPk(req.params.id);
    if (!client) return res.status(404).json({ message: 'Client non trouvé' });

    await client.destroy();
    res.json({ message: 'Client supprimé' });
  } catch (err) {
    console.error('Erreur deleteClient:', err);
    res.status(500).json({ message: 'Erreur lors de la suppression du client' });
  }
};
