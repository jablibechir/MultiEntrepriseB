const sequelize = require('../config/db');
const { DataTypes } = require('sequelize');
const Utilisateur = require('../models/Utilisateur')(sequelize, DataTypes);
const Societe = require('../models/Societe')(sequelize, DataTypes);
const bcrypt = require('bcrypt');

Utilisateur.belongsTo(Societe, { foreignKey: 'code_societe' });

// Vérification utilisateur dans la société
const verifyUserInSociety = async (req, res) => {
  const { login, code_societe } = req.body;

  if (!login || !code_societe) {
    return res.status(400).json({
      success: false,
      message: 'Les champs login et code_societe sont requis',
    });
  }

  try {
    const user = await Utilisateur.findOne({
      where: { login, code_societe },
      include: [{ model: Societe, attributes: ['nom_societe'] }]
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Utilisateur non trouvé dans cette société',
      });
    }

    res.status(200).json({
      success: true,
      user: {
        code_utilisateur: user.code_utilisateur,
        login: user.login,
        role: user.role,
        code_societe: user.code_societe,
        nom_societe: user.Societe ? user.Societe.nom_societe : null,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur serveur lors de la vérification de l’utilisateur',
      error: error.message || error
    });
  }
};

// Récupérer le profil de l'utilisateur connecté
const getUserProfile = async (req, res) => {
  try {
    const user = JSON.parse(req.headers['user'] || '{}');
    const userId = user.code_utilisateur;
    
    if (!userId) {
      return res.status(400).json({
        success: false,
        message: 'Utilisateur non identifié'
      });
    }
    
    const utilisateur = await Utilisateur.findByPk(userId, {
      attributes: ['code_utilisateur', 'login', 'role', 'code_societe']
    });
    
    if (!utilisateur) {
      return res.status(404).json({
        success: false,
        message: 'Utilisateur non trouvé'
      });
    }
    
    res.status(200).json({
      success: true,
      utilisateur: {
        code_utilisateur: utilisateur.code_utilisateur,
        login: utilisateur.login,
        role: utilisateur.role,
        code_societe: utilisateur.code_societe
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur serveur lors de la récupération du profil utilisateur',
      error: error.message || error
    });
  }
};

// Mettre à jour le profil de l'utilisateur connecté
const updateUserProfile = async (req, res) => {
  try {
    const user = JSON.parse(req.headers['user'] || '{}');
    const userId = user.code_utilisateur;
    
    if (!userId) {
      return res.status(400).json({
        success: false,
        message: 'Utilisateur non identifié'
      });
    }
    
    const { login, mot_de_passe } = req.body;
    
    const utilisateur = await Utilisateur.findByPk(userId);
    if (!utilisateur) {
      return res.status(404).json({
        success: false,
        message: 'Utilisateur non trouvé'
      });
    }
    
    if (login && login !== utilisateur.login) {
      const existingUser = await Utilisateur.findOne({ where: { login } });
      if (existingUser) {
        return res.status(400).json({
          success: false,
          message: 'Ce login est déjà utilisé par un autre utilisateur'
        });
      }
      utilisateur.login = login;
    }
    
    if (mot_de_passe) {
      utilisateur.mot_de_passe = mot_de_passe;

    }
    
    await utilisateur.save();
    
    res.status(200).json({
      success: true,
      message: 'Profil utilisateur mis à jour avec succès',
      utilisateur: {
        code_utilisateur: utilisateur.code_utilisateur,
        login: utilisateur.login,
        role: utilisateur.role,
        code_societe: utilisateur.code_societe
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur serveur lors de la mise à jour du profil utilisateur',
      error: error.message || error
    });
  }
};

// Récupérer tous les utilisateurs
const getAllUsers = async (req, res) => {
  try {
    const user = JSON.parse(req.headers['user'] || '{}');
    const userCompanyCode = user.code_societe;
    
    if (!userCompanyCode) {
      return res.status(400).json({
        success: false,
        message: 'Code société requis'
      });
    }
    
    // Pour les admins, on peut voir tous les utilisateurs de la même société
    const users = await Utilisateur.findAll({
      where: { code_societe: userCompanyCode },
      include: [{ model: Societe, attributes: ['nom_societe'] }]
    });
    
    res.status(200).json({
      success: true,
      users: users.map(user => ({
        code_utilisateur: user.code_utilisateur,
        login: user.login,
        role: user.role,
        code_societe: user.code_societe,
        nom_societe: user.Societe ? user.Societe.nom_societe : null,
      }))
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur serveur lors de la récupération des utilisateurs',
      error: error.message || error
    });
  }
};

// Récupérer un utilisateur par ID
const getUserById = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await Utilisateur.findByPk(id, {
      include: [{ model: Societe, attributes: ['nom_societe'] }]
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Utilisateur non trouvé',
      });
    }

    res.status(200).json({
      success: true,
      user: {
        code_utilisateur: user.code_utilisateur,
        login: user.login,
        role: user.role,
        code_societe: user.code_societe,
        nom_societe: user.Societe ? user.Societe.nom_societe : null,
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur serveur lors de la récupération de l\'utilisateur',
      error: error.message || error
    });
  }
};

// Créer un nouvel utilisateur
const createUser = async (req, res) => {
  try {
    const { login, mot_de_passe, role, code_societe } = req.body;

    const existingUser = await Utilisateur.findOne({ where: { login } });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'Un utilisateur avec ce login existe déjà',
      });
    }

    const hashedPassword = await bcrypt.hash(mot_de_passe, 10);

    // Créer l'utilisateur
    const newUser = await Utilisateur.create({
      login,
      mot_de_passe: hashedPassword,
      role,
      code_societe
    });

    res.status(201).json({
      success: true,
      message: 'Utilisateur créé avec succès',
      user: {
        code_utilisateur: newUser.code_utilisateur,
        login: newUser.login,
        role: newUser.role,
        code_societe: newUser.code_societe,
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur serveur lors de la création de l\'utilisateur',
      error: error.message || error
    });
  }
};

// Mettre à jour un utilisateur
const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { login, mot_de_passe, role, code_societe } = req.body;

    const user = await Utilisateur.findByPk(id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Utilisateur non trouvé',
      });
    }

    if (login && login !== user.login) {
      const existingUser = await Utilisateur.findOne({ where: { login } });
      if (existingUser) {
        return res.status(400).json({
          success: false,
          message: 'Un utilisateur avec ce login existe déjà',
        });
      }
      user.login = login;
    }

    if (mot_de_passe) {
      user.mot_de_passe = await bcrypt.hash(mot_de_passe, 10);
    }

    if (role) user.role = role;
    if (code_societe) user.code_societe = code_societe;

    await user.save();

    res.status(200).json({
      success: true,
      message: 'Utilisateur mis à jour avec succès',
      user: {
        code_utilisateur: user.code_utilisateur,
        login: user.login,
        role: user.role,
        code_societe: user.code_societe,
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur serveur lors de la mise à jour de l\'utilisateur',
      error: error.message || error
    });
  }
};

// Supprimer un utilisateur
const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await Utilisateur.findByPk(id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'Utilisateur non trouvé',
      });
    }

    await user.destroy();

    res.status(200).json({
      success: true,
      message: 'Utilisateur supprimé avec succès',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Erreur serveur lors de la suppression de l\'utilisateur',
      error: error.message || error
    });
  }
};

module.exports = {
  verifyUserInSociety,
  getUserProfile,
  updateUserProfile,
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
};
