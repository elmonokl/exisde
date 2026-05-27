const { body, validationResult } = require('express-validator');
const { CATEGORIAS_PRODUCTO } = require('../constants/categorias');

const manejarErrores = (req, res, next) => {
  const errores = validationResult(req);
  if (!errores.isEmpty()) {
    const mensajes = errores.array().map((e) => e.msg).join(', ');
    return res.status(400).json({ success: false, message: mensajes });
  }
  next();
};

const validarContacto = [
  body('nombre').trim().notEmpty().withMessage('El nombre es obligatorio').isLength({ max: 100 }),
  body('email').isEmail().withMessage('Email inválido').normalizeEmail(),
  body('tipoProyecto').notEmpty().withMessage('El tipo de proyecto es obligatorio'),
  body('mensaje').optional().isLength({ max: 2000 }),
  manejarErrores,
];

const validarLogin = [
  body('email').isEmail().withMessage('Email inválido'),
  body('password').notEmpty().withMessage('La contraseña es requerida'),
  manejarErrores,
];

const validarProyecto = [
  body('titulo').trim().notEmpty().withMessage('El título es obligatorio'),
  body('descripcion').trim().notEmpty().withMessage('La descripción es obligatoria'),
  body('categoria')
    .isIn(CATEGORIAS_PRODUCTO)
    .withMessage('Categoría inválida'),
  body('ubicacion').trim().notEmpty().withMessage('El uso en obra es obligatorio'),
  manejarErrores,
];

module.exports = { validarContacto, validarLogin, validarProyecto, manejarErrores };
