// backend/src/routes/index.js
const express = require('express');
const router = express.Router();

// Ini benar pakai ../ karena keluar dari folder routes ke folder src
const authController = require('../controllers/authController');

router.post('/login', authController.login);
router.post('/register', authController.register);
router.post('/google-login', authController.googleLogin);




module.exports = router;