const express = require('express');
const router = express.Router();
const { login, getMe } = require('../controllers/authController');
const { proteger } = require('../middleware/auth');
const { validarLogin } = require('../middleware/validaciones');

router.post('/login', validarLogin, login);
router.get('/me', proteger, getMe);

module.exports = router;
