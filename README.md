# Tech Obra — MERN + MVC

Sitio web personal para **vender tablets, celulares y electrodomésticos orientados a obra** (faena, caseta, oficina en terreno). Incluye catálogo público, formulario de cotización, WhatsApp directo y panel admin para gestionar productos y solicitudes.

**Stack:** MongoDB · Express · React · Node.js · Arquitectura MVC

**Paleta:** verde · gris · café · blanco

---

## Credenciales de administrador

Tras ejecutar el seed (`npm run seed`), usa estas credenciales en **http://localhost:5173/admin/login**:

| Campo | Valor |
|-------|--------|
| **Email** | `admin@techobra.cl` |
| **Contraseña** | `Admin123!` |

> El seed **borra y recrea** usuarios, productos y contactos demo. No lo ejecutes en producción con datos reales sin respaldo.

**WhatsApp del sitio:** configurado en `frontend/.env` como `VITE_WHATSAPP_NUMBER=56954287706` (+56 9 5428 7706).

---

## ¿Qué hace cada parte del código?

### Visión general

```
Visitante → React (landing) → API Express → MongoDB
Admin     → Login JWT      → Rutas protegidas → Misma API
```

### Backend (`/backend`)

| Archivo / carpeta | Función |
|-------------------|---------|
| `server.js` | Arranca el servidor y conecta a MongoDB |
| `app.js` | Express: seguridad (Helmet, CORS, rate limit), rutas y errores |
| `config/db.js` | Conexión Mongoose (`MONGODB_URI`) |
| `models/Usuario.js` | Admin del panel; contraseña hasheada con bcrypt |
| `models/Proyecto.js` | **Productos** del catálogo (colección `proyectos`) |
| `models/Contacto.js` | Cotizaciones enviadas desde el formulario |
| `controllers/*` | Lógica de negocio (CRUD, login, estadísticas) |
| `routes/*` | URLs `/api/auth`, `/api/proyectos`, `/api/contacto` |
| `middleware/auth.js` | Protege rutas admin con JWT |
| `middleware/validaciones.js` | Reglas con express-validator |
| `constants/categorias.js` | Categorías únicas: Tablets, Celulares, Electrodomésticos |
| `utils/errores.js` | Respuestas 400 de validación Mongoose (sin duplicar código) |
| `seed.js` | Carga admin, productos y contactos de prueba |

**Campos del modelo Producto (`Proyecto.js`) — nombres históricos:**

| Campo en BD | Significado real |
|-------------|------------------|
| `titulo` | Nombre del producto |
| `descripcion` | Descripción |
| `categoria` | Tablets / Celulares / Electrodomésticos |
| `ubicacion` | Uso en obra (ej. "Capataz, caseta") |
| `metros` | **Precio referencial en CLP** |
| `anio` | Año del modelo (opcional) |
| `destacado` | Aparece prioritario en listados |
| `activo` | `false` = soft delete (no se muestra al público) |

### Frontend (`/frontend/src`)

| Archivo / carpeta | Función |
|-------------------|---------|
| `App.jsx` | Rutas: landing, login admin, dashboard |
| `pages/Home.jsx` | Compone las secciones de la landing |
| `components/Hero.jsx` | Portada y llamados a la acción |
| `components/BeneficiosObra.jsx` | Por qué comprar tech para obra |
| `components/Servicios.jsx` | Categorías que vendes |
| `components/GaleriaProyectos.jsx` | Catálogo desde la API |
| `components/FormularioContacto.jsx` | Envío de cotizaciones |
| `components/WhatsAppBtn.jsx` | Botón flotante a tu WhatsApp |
| `components/Navbar.jsx` / `Footer.jsx` | Navegación y pie |
| `context/AuthContext.jsx` | Sesión admin (token JWT) |
| `context/ContentEditContext.jsx` | Modo “Editar textos” → `localStorage` |
| `components/EditableText.jsx` | Bloques de texto editables en la página |
| `components/EditorToolbar.jsx` | Botones Editar / Guardar / Cancelar |
| `constants/index.js` | Categorías, estados y tipos de cotización (sin duplicar listas) |
| `services/api.js` | Llamadas HTTP con Axios + JWT automático |
| `pages/AdminDashboard.jsx` | Lista de cotizaciones, stats, pestaña productos |
| `pages/AdminProyectos.jsx` | Alta/edición/baja de productos |
| `pages/AdminContactoDetalle.jsx` | Detalle de una cotización |
| `styles/global.css` | Estilos responsive y paleta de colores |

### Flujo MVC

```
Usuario → routes/ → middleware → controllers/ → models/ → MongoDB
                                      ↓
                               JSON al frontend
                                      ↓
                         services/api.js → componentes React
```

---

## Instalación y ejecución

### Requisitos

- Node.js 18+
- MongoDB (local o Atlas)

### 1. Instalar dependencias

```bash
# Desde la raíz del proyecto
npm run install:all
```

### 2. Variables de entorno

**Backend** — copia `backend/.env.example` → `backend/.env`:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/constructora_elite
JWT_SECRET=tu_secreto_largo_y_aleatorio
JWT_EXPIRES_IN=7d
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

**Frontend** — copia `frontend/.env.example` → `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000/api
VITE_WHATSAPP_NUMBER=56954287706
VITE_WHATSAPP_MSG=Hola%2C%20necesito%20cotizar%20equipos%20para%20mi%20obra
```

### 3. Cargar datos iniciales (admin + productos demo)

```bash
npm run seed
```

### 4. Levantar servidores

```bash
# Ambos a la vez (raíz)
npm run dev
```

O por separado:

```bash
npm run dev:backend   # http://localhost:5000
npm run dev:frontend  # http://localhost:5173
```

---

## Rutas de la API

### Públicas

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/health` | Estado del servidor |
| GET | `/api/proyectos` | Catálogo de productos activos |
| GET | `/api/proyectos/:id` | Detalle de un producto |
| POST | `/api/contacto` | Enviar cotización (máx. 10/hora) |
| POST | `/api/auth/login` | Login admin → devuelve JWT |

### Privadas (header `Authorization: Bearer <token>`)

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/auth/me` | Usuario logueado |
| GET | `/api/contacto` | Listar cotizaciones (paginado) |
| GET | `/api/contacto/stats` | Estadísticas del dashboard |
| GET | `/api/contacto/:id` | Ver cotización (marca como leída) |
| PATCH | `/api/contacto/:id` | Cambiar estado / notas internas |
| DELETE | `/api/contacto/:id` | Eliminar cotización |
| POST | `/api/proyectos` | Crear producto |
| PUT | `/api/proyectos/:id` | Editar producto |
| DELETE | `/api/proyectos/:id` | Eliminar producto (soft delete) |

---

## Funciones del sitio para el visitante

1. **Ver catálogo** filtrado por Tablets / Celulares / Electrodomésticos  
2. **Pedir cotización** por formulario o WhatsApp  
3. **Editar textos** (botón inferior “Editar textos”) — guarda en el navegador, útil para personalizar sin tocar código  

## Funciones del panel admin

1. **Contactos** — ver cotizaciones, cambiar estado, notas, responder por email/WhatsApp  
2. **Productos** — crear, editar precio/uso en obra, destacar o desactivar  

---

## Seguridad

- Helmet, CORS por origen, rate limiting global y en formulario de contacto  
- JWT con expiración configurable  
- Contraseñas con bcrypt (12 rondas)  
- Validación de entrada con express-validator  

---

## Estructura del repositorio

```
constructora-mern/
├── backend/
│   ├── config/
│   ├── constants/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── app.js
│   ├── server.js
│   └── seed.js
├── frontend/
│   └── src/
│       ├── components/
│       ├── constants/
│       ├── context/
│       ├── pages/
│       ├── services/
│       └── styles/
├── package.json          # Scripts: install:all, dev, seed
└── README.md
```

---

## Scripts útiles (raíz)

| Comando | Acción |
|---------|--------|
| `npm run install:all` | Instala backend + frontend |
| `npm run seed` | Ejecuta seed (admin + demos) |
| `npm run dev` | Backend + frontend en paralelo |
| `npm run build` | Build de producción del frontend |

---

## Stack tecnológico

| Capa | Tecnología |
|------|------------|
| Base de datos | MongoDB + Mongoose |
| Backend | Node.js + Express |
| Autenticación | JWT + Bcrypt |
| Validación | express-validator |
| Seguridad | Helmet + CORS + Rate Limit |
| Frontend | React 18 + Vite |
| Routing | React Router v6 |
| HTTP | Axios |
| Estado | Context API |
