/**
 * Constantes compartidas del frontend.
 * Evita duplicar listas entre catálogo, admin y formulario.
 */

/** Categorías de productos (Tablets, Celulares, Electrodomésticos) */
export const CATEGORIAS_PRODUCTO = ['Tablets', 'Celulares', 'Electrodomésticos'];

export const CATEGORIAS_FILTRO = ['Todos', ...CATEGORIAS_PRODUCTO];

/** Opciones del formulario público de cotización */
export const TIPOS_COTIZACION = [
  'Tablet para obra',
  'Celular resistente',
  'Electrodoméstico (caseta/faena)',
  'Pack equipamiento completo',
  'Cotización por volumen',
  'Otro',
];

/** Estados de seguimiento de cotizaciones en el panel admin */
export const ESTADOS_CONTACTO = ['pendiente', 'contactado', 'en_proceso', 'cerrado'];

export const COLORES_ESTADO = {
  pendiente: '#8b6914',
  contactado: '#3d7a5c',
  en_proceso: '#6b7280',
  cerrado: '#9ca3af',
};

export const ETIQUETAS_ESTADO = {
  pendiente: 'Pendiente',
  contactado: 'Contactado',
  en_proceso: 'En proceso',
  cerrado: 'Cerrado',
};

/** Iconos y colores del catálogo por categoría */
export const ICONOS_CATEGORIA = {
  Tablets: '📱',
  Celulares: '📲',
  Electrodomésticos: '🔌',
};

export const COLORES_CATEGORIA = {
  Tablets: '#3d7a5c',
  Celulares: '#6b7280',
  Electrodomésticos: '#5c4033',
};
