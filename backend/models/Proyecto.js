const mongoose = require('mongoose');
const { CATEGORIAS_PRODUCTO } = require('../constants/categorias');

/**
 * Modelo Producto (colección: proyectos).
 * Nota: algunos campos conservan nombres históricos del scaffold MVC:
 * - metros  → precio referencial en CLP
 * - ubicacion → uso recomendado en obra (ej. "Capataz, caseta")
 */
const proyectoSchema = new mongoose.Schema(
  {
    titulo: {
      type: String,
      required: [true, 'El título es obligatorio'],
      trim: true,
      maxlength: [150, 'El título no puede superar 150 caracteres'],
    },
    descripcion: {
      type: String,
      required: [true, 'La descripción es obligatoria'],
      trim: true,
      maxlength: [1000, 'La descripción no puede superar 1000 caracteres'],
    },
    categoria: {
      type: String,
      required: [true, 'La categoría es obligatoria'],
      enum: CATEGORIAS_PRODUCTO,
    },
    ubicacion: {
      type: String,
      required: [true, 'El uso en obra es obligatorio'],
      trim: true,
    },
    metros: {
      type: Number,
      min: [0, 'El precio no puede ser negativo'],
    },
    anio: {
      type: Number,
      min: 2000,
      max: new Date().getFullYear() + 2,
    },
    imagen: {
      type: String,
      default: '',
    },
    destacado: {
      type: Boolean,
      default: false,
    },
    activo: {
      type: Boolean,
      default: true,
    },
    orden: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

proyectoSchema.index({ categoria: 1 });
proyectoSchema.index({ destacado: -1, orden: 1 });
proyectoSchema.index({ activo: 1 });

module.exports = mongoose.model('Proyecto', proyectoSchema);
