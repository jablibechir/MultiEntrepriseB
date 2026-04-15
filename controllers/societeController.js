const sequelize = require('../config/db');
const { DataTypes } = require('sequelize');
const Societe = require('../models/Societe')(sequelize, DataTypes);

// Récupérer toutes les sociétés
const getAllSocietes = async (req, res) => {
  try {
    const societes = await Societe.findAll({ attributes: ['code_societe', 'nom_societe'] });
    res.status(200).json(societes);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Erreur lors du chargement des sociétés",
      error: error.message || error
    });
  }
};

// Récupérer les paramètres de la société de l'utilisateur connecté
const getCompanySettings = async (req, res) => {
  try {
    // Récupérer le code_societe de l'utilisateur connecté
    const user = JSON.parse(req.headers['user'] || '{}');
    const userCompanyCode = user.code_societe;
    

    if (!userCompanyCode) {
      return res.status(400).json({
        success: false,
        message: 'Code société requis'
      });
    }
    
    // Récupérer les informations de la société
    const societe = await Societe.findByPk(userCompanyCode, {
      attributes: ['code_societe', 'nom_societe', 'logo']
    });
    
    if (!societe) {
      return res.status(404).json({
        success: false,
        message: 'Société non trouvée'
      });
    }
    
    res.status(200).json({
      success: true,
      societe: {
        code_societe: societe.code_societe,
        nom_societe: societe.nom_societe,
        logo: societe.logo ? societe.logo.toString('base64') : null
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur serveur lors de la récupération des paramètres de la société',
      error: error.message || error
    });
  }
};

// Mettre à jour les paramètres de la société
const updateCompanySettings = async (req, res) => {
  try {
   
    const user = JSON.parse(req.headers['user'] || '{}');
    const userCompanyCode = user.code_societe;
    

    if (user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Accès refusé. Seuls les administrateurs peuvent modifier les paramètres de la société.'
      });
    }
    
  
    if (!userCompanyCode) {
      return res.status(400).json({
        success: false,
        message: 'Code société requis'
      });
    }
    
    const { nom_societe, logo } = req.body;
    

    const societe = await Societe.findByPk(userCompanyCode);
    if (!societe) {
      return res.status(404).json({
        success: false,
        message: 'Société non trouvée'
      });
    }
 
    if (nom_societe) societe.nom_societe = nom_societe;
    
    if (logo) {
      const logoBuffer = Buffer.from(logo, 'base64');
      societe.logo = logoBuffer;
    }
    
    await societe.save();
    
    res.status(200).json({
      success: true,
      message: 'Paramètres de la société mis à jour avec succès',
      societe: {
        code_societe: societe.code_societe,
        nom_societe: societe.nom_societe,
        logo: societe.logo ? societe.logo.toString('base64') : null
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur serveur lors de la mise à jour des paramètres de la société',
      error: error.message || error
    });
  }
};

module.exports = { 
  getAllSocietes,
  getCompanySettings,
  updateCompanySettings
};
