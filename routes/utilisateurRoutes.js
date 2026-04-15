const express = require('express');
const router = express.Router();
const { 
  verifyUserInSociety,
  getUserProfile,
  updateUserProfile,
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser
} = require('../controllers/utilisateurController');

// Route de vérification utilisateur
router.post('/verify', verifyUserInSociety);

// Routes pour le profil utilisateur
router.get('/profile', getUserProfile);
router.put('/profile', updateUserProfile);

// Routes CRUD pour les utilisateurs
router.get('/', getAllUsers);
router.get('/:id', getUserById);
router.post('/', createUser);
router.put('/:id', updateUser);
router.delete('/:id', deleteUser);

module.exports = router;
