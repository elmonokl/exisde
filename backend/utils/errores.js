/**
 * Respuestas de error reutilizables en controladores.
 */

/** Convierte un ValidationError de Mongoose en respuesta HTTP 400 */
const responderValidationMongoose = (res, error) => {
  const mensajes = Object.values(error.errors).map((e) => e.message);
  return res.status(400).json({ success: false, message: mensajes.join(', ') });
};

module.exports = { responderValidationMongoose };
