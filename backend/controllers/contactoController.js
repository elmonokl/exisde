const Contacto = require('../models/Contacto');
const { responderValidationMongoose } = require('../utils/errores');

// POST /api/contacto
// Público — recibe formulario del sitio
const crearContacto = async (req, res) => {
  try {
    const { nombre, empresa, email, telefono, tipoProyecto, mensaje } = req.body;

    const contacto = await Contacto.create({
      nombre,
      empresa,
      email,
      telefono,
      tipoProyecto,
      mensaje,
    });

    res.status(201).json({
      success: true,
      message: 'Tu solicitud fue recibida. Te contactaremos pronto.',
      data: { id: contacto._id },
    });
  } catch (error) {
    if (error.name === 'ValidationError') return responderValidationMongoose(res, error);
    console.error('Error crearContacto:', error);
    res.status(500).json({ success: false, message: 'Error interno del servidor' });
  }
};

// GET /api/admin/contactos
// Privado — lista paginada para el panel admin
const obtenerContactos = async (req, res) => {
  try {
    const { page = 1, limit = 10, estado, tipoProyecto } = req.query;
    const skip = (Number(page) - 1) * Number(limit);

    const filtro = {};
    if (estado) filtro.estado = estado;
    if (tipoProyecto) filtro.tipoProyecto = tipoProyecto;

    const [contactos, total] = await Promise.all([
      Contacto.find(filtro)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(Number(limit)),
      Contacto.countDocuments(filtro),
    ]);

    res.json({
      success: true,
      data: contactos,
      pagination: {
        total,
        page: Number(page),
        pages: Math.ceil(total / Number(limit)),
        limit: Number(limit),
      },
    });
  } catch (error) {
    console.error('Error obtenerContactos:', error);
    res.status(500).json({ success: false, message: 'Error interno del servidor' });
  }
};

// GET /api/admin/contactos/:id
// Privado — detalle de un contacto y lo marca como leído
const obtenerContactoPorId = async (req, res) => {
  try {
    const contacto = await Contacto.findById(req.params.id);
    if (!contacto) {
      return res.status(404).json({ success: false, message: 'Contacto no encontrado' });
    }

    if (!contacto.leido) {
      contacto.leido = true;
      await contacto.save();
    }

    res.json({ success: true, data: contacto });
  } catch (error) {
    console.error('Error obtenerContactoPorId:', error);
    res.status(500).json({ success: false, message: 'Error interno del servidor' });
  }
};

// PATCH /api/admin/contactos/:id
// Privado — actualiza estado o notas internas
const actualizarContacto = async (req, res) => {
  try {
    const { estado, notasInternas } = req.body;
    const contacto = await Contacto.findById(req.params.id);

    if (!contacto) {
      return res.status(404).json({ success: false, message: 'Contacto no encontrado' });
    }

    if (estado) contacto.estado = estado;
    if (notasInternas !== undefined) contacto.notasInternas = notasInternas;

    await contacto.save();

    res.json({ success: true, data: contacto, message: 'Contacto actualizado' });
  } catch (error) {
    console.error('Error actualizarContacto:', error);
    res.status(500).json({ success: false, message: 'Error interno del servidor' });
  }
};

// DELETE /api/admin/contactos/:id
// Privado
const eliminarContacto = async (req, res) => {
  try {
    const contacto = await Contacto.findByIdAndDelete(req.params.id);
    if (!contacto) {
      return res.status(404).json({ success: false, message: 'Contacto no encontrado' });
    }
    res.json({ success: true, message: 'Contacto eliminado' });
  } catch (error) {
    console.error('Error eliminarContacto:', error);
    res.status(500).json({ success: false, message: 'Error interno del servidor' });
  }
};

// GET /api/admin/contactos/stats
// Privado — estadísticas para el dashboard
const obtenerStats = async (req, res) => {
  try {
    const [total, pendientes, contactados, noLeidos] = await Promise.all([
      Contacto.countDocuments(),
      Contacto.countDocuments({ estado: 'pendiente' }),
      Contacto.countDocuments({ estado: 'contactado' }),
      Contacto.countDocuments({ leido: false }),
    ]);

    const porTipo = await Contacto.aggregate([
      { $group: { _id: '$tipoProyecto', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]);

    res.json({
      success: true,
      data: { total, pendientes, contactados, noLeidos, porTipo },
    });
  } catch (error) {
    console.error('Error obtenerStats:', error);
    res.status(500).json({ success: false, message: 'Error interno del servidor' });
  }
};

module.exports = {
  crearContacto,
  obtenerContactos,
  obtenerContactoPorId,
  actualizarContacto,
  eliminarContacto,
  obtenerStats,
};
