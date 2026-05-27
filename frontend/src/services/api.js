/**
 * Cliente HTTP centralizado.
 * - Público: catálogo y formulario de contacto
 * - Privado: rutas admin con JWT en localStorage
 */
import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

// Interceptor — agrega token JWT si existe
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Interceptor — manejo global de errores
api.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/admin/login';
    }
    return Promise.reject(error);
  }
);

// ── Servicios de Proyectos ─────────────────────────────────
export const proyectoService = {
  obtenerTodos: (params = {}) => api.get('/proyectos', { params }),
  obtenerPorId: (id) => api.get(`/proyectos/${id}`),
  crear: (data) => api.post('/proyectos', data),
  actualizar: (id, data) => api.put(`/proyectos/${id}`, data),
  eliminar: (id) => api.delete(`/proyectos/${id}`),
};

// ── Servicios de Contacto ──────────────────────────────────
export const contactoService = {
  enviar: (data) => api.post('/contacto', data),
  obtenerTodos: (params = {}) => api.get('/contacto', { params }),
  obtenerPorId: (id) => api.get(`/contacto/${id}`),
  actualizar: (id, data) => api.patch(`/contacto/${id}`, data),
  eliminar: (id) => api.delete(`/contacto/${id}`),
  stats: () => api.get('/contacto/stats'),
};

// ── Auth ───────────────────────────────────────────────────
export const authService = {
  login: (data) => api.post('/auth/login', data),
  getMe: () => api.get('/auth/me'),
};

export default api;
