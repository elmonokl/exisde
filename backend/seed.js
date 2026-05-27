/**
 * Datos iniciales: admin, productos demo y cotizaciones de ejemplo.
 * Uso: npm run seed (desde /backend o npm run seed desde la raíz)
 */
require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const Usuario = require('./models/Usuario');
const Proyecto = require('./models/Proyecto');
const Contacto = require('./models/Contacto');

const usuarios = [
  {
    nombre: 'Admin Tech Obra',
    email: 'admin@techobra.cl',
    password: 'Admin123!',
    rol: 'superadmin',
  },
];

const productos = [
  {
    titulo: 'Tablet Samsung Tab Active 4',
    descripcion: 'Pantalla 10.4", IP68, ideal para planos, fotos de avance y reportes en terreno. Incluye funda reforzada.',
    categoria: 'Tablets',
    ubicacion: 'Capataz, supervisión, topografía',
    metros: 389990,
    anio: 2024,
    destacado: true,
    orden: 1,
  },
  {
    titulo: 'Tablet Lenovo Tab M10 Obra',
    descripcion: 'Relación precio/rendimiento para equipos de 5+ personas. Buena batería y lectura de PDF en exterior.',
    categoria: 'Tablets',
    ubicacion: 'Bodega, oficina en terreno',
    metros: 199990,
    anio: 2024,
    destacado: true,
    orden: 2,
  },
  {
    titulo: 'Celular Samsung XCover6 Pro',
    descripcion: 'Botones físicos, resistencia a golpes y humedad. Perfecto para capataz y jefe de obra.',
    categoria: 'Celulares',
    ubicacion: 'Capataz, faena, bodega',
    metros: 449990,
    anio: 2024,
    destacado: true,
    orden: 3,
  },
  {
    titulo: 'Celular Ulefone Armor X12',
    descripcion: 'Económico y robusto. Batería de larga duración para jornadas de 10+ horas en obra.',
    categoria: 'Celulares',
    ubicacion: 'Maestro mayor, capataz',
    metros: 179990,
    anio: 2024,
    destacado: true,
    orden: 4,
  },
  {
    titulo: 'Microondas 20L Caseta',
    descripcion: 'Compacto, fácil de limpiar. Voltaje estándar para caseta y comedor de obra.',
    categoria: 'Electrodomésticos',
    ubicacion: 'Caseta, comedor faena',
    metros: 69990,
    anio: 2024,
    destacado: false,
    orden: 5,
  },
  {
    titulo: 'Refrigerador 90L Oficina Terreno',
    descripcion: 'Bajo consumo, ideal para oficina en terreno y caseta con varios trabajadores.',
    categoria: 'Electrodomésticos',
    ubicacion: 'Oficina terreno, caseta',
    metros: 159990,
    anio: 2024,
    destacado: false,
    orden: 6,
  },
  {
    titulo: 'Hervidor Industrial 5L',
    descripcion: 'Acero inoxidable, uso intensivo en faena. Para casetas con alto flujo de personal.',
    categoria: 'Electrodomésticos',
    ubicacion: 'Caseta, comedor',
    metros: 44990,
    anio: 2024,
    destacado: false,
    orden: 7,
  },
];

const contactosDemo = [
  {
    nombre: 'Pedro Soto',
    empresa: 'Obra Edificio Norte',
    email: 'pedro.soto@obra.cl',
    telefono: '+56 9 8765 4321',
    tipoProyecto: 'Tablet para obra',
    mensaje: 'Necesito 6 tablets para capataces con entrega en Maipú la próxima semana.',
    estado: 'pendiente',
  },
  {
    nombre: 'María González',
    empresa: 'Constructora MG',
    email: 'm.gonzalez@gmail.com',
    telefono: '+56 9 1234 5678',
    tipoProyecto: 'Pack equipamiento completo',
    mensaje: 'Cotizar pack: 10 celulares + 4 microondas para caseta nueva en Chicureo.',
    estado: 'contactado',
    leido: true,
  },
  {
    nombre: 'Luis Ramírez',
    email: 'l.ramirez@faena.cl',
    tipoProyecto: 'Celular resistente',
    mensaje: 'Busco celulares económicos resistentes para bodega, unos 15 equipos.',
    estado: 'en_proceso',
    leido: true,
  },
];

const seed = async () => {
  try {
    await connectDB();
    console.log('\n🌱 Iniciando seed Tech Obra...\n');

    await Promise.all([
      Usuario.deleteMany({}),
      Proyecto.deleteMany({}),
      Contacto.deleteMany({}),
    ]);
    console.log('🗑️  Colecciones limpiadas');

    for (const u of usuarios) {
      await Usuario.create(u);
    }
    console.log(`✅ ${usuarios.length} usuario(s) creado(s)`);

    await Proyecto.insertMany(productos);
    console.log(`✅ ${productos.length} producto(s) creado(s)`);

    await Contacto.insertMany(contactosDemo);
    console.log(`✅ ${contactosDemo.length} contacto(s) demo creado(s)`);

    console.log('\n🎉 Seed completado!\n');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('  Admin email   : admin@techobra.cl');
    console.log('  Admin password: Admin123!');
    console.log('  Sitio         : http://localhost:5173');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error en seed:', error.message);
    process.exit(1);
  }
};

seed();
