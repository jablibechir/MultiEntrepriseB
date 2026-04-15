const express = require('express');
const router = express.Router();
const { getAllSocietes, getCompanySettings, updateCompanySettings } = require('../controllers/societeController');

router.get('/', getAllSocietes);
router.get('/settings', getCompanySettings);
router.put('/settings', updateCompanySettings);

module.exports = router;
