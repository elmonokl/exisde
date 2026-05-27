/**
 * Punto de entrada del backend.
 * Conecta MongoDB y levanta Express en el puerto definido en .env (default 5000).
 */
require('dotenv').config();
const app = require('./app');
const connectDB = require('./config/db');

const PORT = process.env.PORT || 5000;

const iniciar = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
    console.log(`📦 Entorno: ${process.env.NODE_ENV}`);
  });
};

iniciar();
