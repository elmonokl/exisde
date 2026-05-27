import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const RutaProtegida = ({ children }) => {
  const { estaAutenticado, cargando } = useAuth();

  if (cargando) {
    return (
      <div style={{ minHeight: '100vh', background: '#111', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <p style={{ color: '#3d7a5c', fontFamily: 'Georgia, serif' }}>Verificando acceso...</p>
      </div>
    );
  }

  return estaAutenticado ? children : <Navigate to="/admin/login" replace />;
};

export default RutaProtegida;
