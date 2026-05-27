const Proyecto = require('../models/Proyecto');
const { responderValidationMongoose } = require('../utils/errores');

// GET /api/proyectos
// Público — lista proyectos activos con filtros opcionales
const obtenerProyectos = async (req, res) => {
  try {
    const { categoria, destacado, limit = 20 } = req.query;

    const filtro = { activo: true };
    if (categoria) filtro.categoria = categoria;
    if (destacado === 'true') filtro.destacado = true;

    const proyectos = await Proyecto.find(filtro)
      .sort({ destacado: -1, orden: 1, createdAt: -1 })
      .limit(Number(limit))
      .select('-__v');

    res.json({ success: true, data: proyectos, total: proyectos.length });
  } catch (error) {
    console.error('Error obtenerProyectos:', error);
    res.status(500).json({ success: false, message: 'Error interno del servidor' });
  }
};

// GET /api/proyectos/:id
// Público
const obtenerProyectoPorId = async (req, res) => {
  try {
    const proyecto = await Proyecto.findOne({ _id: req.params.id, activo: true });
    if (!proyecto) {
      return res.status(404).json({ success: false, message: 'Proyecto no encontrado' });
    }
    res.json({ success: true, data: proyecto });
  } catch (error) {
    console.error('Error obtenerProyectoPorId:', error);
    res.status(500).json({ success: false, message: 'Error interno del servidor' });
  }
};

// POST /api/admin/proyectos
// Privado
const crearProyecto = async (req, res) => {
  try {
    const { titulo, descripcion, categoria, ubicacion, metros, anio, imagen, destacado, orden } = req.body;

    const proyecto = await Proyecto.create({
      titulo, descripcion, categoria, ubicacion,
      metros, anio, imagen, destacado, orden,
    });

    res.status(201).json({ success: true, data: proyecto, message: 'Proyecto creado' });
  } catch (error) {
    if (error.name === 'ValidationError') return responderValidationMongoose(res, error);
    console.error('Error crearProyecto:', error);
    res.status(500).json({ success: false, message: 'Error interno del servidor' });
  }
};

// PUT /api/admin/proyectos/:id
// Privado
const actualizarProyecto = async (req, res) => {
  try {
    const proyecto = await Proyecto.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!proyecto) {
      return res.status(404).json({ success: false, message: 'Proyecto no encontrado' });
    }

    res.json({ success: true, data: proyecto, message: 'Proyecto actualizado' });
  } catch (error) {
    console.error('Error actualizarProyecto:', error);
    res.status(500).json({ success: false, message: 'Error interno del servidor' });
  }
};

// DELETE /api/admin/proyectos/:id
// Privado — soft delete
const eliminarProyecto = async (req, res) => {
  try {
    const proyecto = await Proyecto.findByIdAndUpdate(
      req.params.id,
      { activo: false },
      { new: true }
    );

    if (!proyecto) {
      return res.status(404).json({ success: false, message: 'Proyecto no encontrado' });
    }

    res.json({ success: true, message: 'Proyecto eliminado' });
  } catch (error) {
    console.error('Error eliminarProyecto:', error);
    res.status(500).json({ success: false, message: 'Error interno del servidor' });
  }
};

module.exports = {
  obtenerProyectos,
  obtenerProyectoPorId,
  crearProyecto,
  actualizarProyecto,
  eliminarProyecto,
};
