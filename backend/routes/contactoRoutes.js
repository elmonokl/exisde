const express = require('express');
const router = express.Router();
const {
  crearContacto,
  obtenerContactos,
  obtenerContactoPorId,
  actualizarContacto,
  eliminarContacto,
  obtenerStats,
} = require('../controllers/contactoController');
const { proteger } = require('../middleware/auth');
const { validarContacto } = require('../middleware/validaciones');

// Público
router.post('/', validarContacto, crearContacto);

// Privado — panel admin
router.use(proteger);
router.get('/stats', obtenerStats);
router.get('/', obtenerContactos);
router.get('/:id', obtenerContactoPorId);
router.patch('/:id', actualizarContacto);
router.delete('/:id', eliminarContacto);

module.exports = router;
