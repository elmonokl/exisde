const express = require('express');
const router = express.Router();
const {
  obtenerProyectos,
  obtenerProyectoPorId,
  crearProyecto,
  actualizarProyecto,
  eliminarProyecto,
} = require('../controllers/proyectoController');
const { proteger } = require('../middleware/auth');
const { validarProyecto } = require('../middleware/validaciones');

// Públicas
router.get('/', obtenerProyectos);
router.get('/:id', obtenerProyectoPorId);

// Privadas
router.use(proteger);
router.post('/', validarProyecto, crearProyecto);
router.put('/:id', actualizarProyecto);
router.delete('/:id', eliminarProyecto);

module.exports = router;
