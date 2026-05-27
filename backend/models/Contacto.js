const mongoose = require('mongoose');

const contactoSchema = new mongoose.Schema(
  {
    nombre: {
      type: String,
      required: [true, 'El nombre es obligatorio'],
      trim: true,
      maxlength: [100, 'El nombre no puede superar 100 caracteres'],
    },
    empresa: {
      type: String,
      trim: true,
      maxlength: [150, 'La empresa no puede superar 150 caracteres'],
      default: '',
    },
    email: {
      type: String,
      required: [true, 'El email es obligatorio'],
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'El email no tiene un formato válido'],
    },
    telefono: {
      type: String,
      trim: true,
      maxlength: [20, 'El teléfono no puede superar 20 caracteres'],
      default: '',
    },
    tipoProyecto: {
      type: String,
      required: [true, 'El tipo de proyecto es obligatorio'],
      enum: [
        'Tablet para obra',
        'Celular resistente',
        'Electrodoméstico (caseta/faena)',
        'Pack equipamiento completo',
        'Cotización por volumen',
        'Otro',
      ],
    },
    mensaje: {
      type: String,
      trim: true,
      maxlength: [2000, 'El mensaje no puede superar 2000 caracteres'],
      default: '',
    },
    estado: {
      type: String,
      enum: ['pendiente', 'contactado', 'en_proceso', 'cerrado'],
      default: 'pendiente',
    },
    leido: {
      type: Boolean,
      default: false,
    },
    notasInternas: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

contactoSchema.index({ email: 1 });
contactoSchema.index({ estado: 1 });
contactoSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Contacto', contactoSchema);
