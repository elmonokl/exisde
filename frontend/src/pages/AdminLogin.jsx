import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AdminLogin = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      setCargando(true);
      await login(form.email, form.password);
      navigate('/admin/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Credenciales inválidas');
    } finally {
      setCargando(false);
    }
  };

  return (
    <div style={estilos.wrap}>
      <div style={estilos.card}>
        <h1 style={estilos.logo}>TECH <span style={{ color: '#3d7a5c' }}>OBRA</span></h1>
        <p style={estilos.sub}>Panel de administración</p>
        <form onSubmit={handleSubmit} noValidate>
          <div style={estilos.grupo}>
            <label style={estilos.label}>Correo electrónico</label>
            <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} style={estilos.input} placeholder="admin@techobra.cl" required />
          </div>
          <div style={estilos.grupo}>
            <label style={estilos.label}>Contraseña</label>
            <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} style={estilos.input} required />
          </div>
          {error && <p style={estilos.error}>{error}</p>}
          <button type="submit" disabled={cargando} style={estilos.btn}>
            {cargando ? 'Ingresando...' : 'Ingresar'}
          </button>
        </form>
        <a href="/" style={estilos.back}>← Volver al sitio</a>
      </div>
    </div>
  );
};

const estilos = {
  wrap: { minHeight: '100vh', background: '#111', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' },
  card: { background: '#4a4a4a', border: '1px solid rgba(61,122,92,0.35)', borderRadius: '4px', padding: '2.5rem 2rem', width: '100%', maxWidth: '400px' },
  logo: { color: '#c4a77d', fontFamily: 'Georgia, serif', fontSize: '1.1rem', letterSpacing: '0.15em', fontWeight: 'normal', marginBottom: '0.3rem', textAlign: 'center' },
  sub: { color: 'rgba(255,255,255,0.3)', fontFamily: 'Arial, sans-serif', fontSize: '0.8rem', textAlign: 'center', marginBottom: '2rem' },
  grupo: { marginBottom: '1rem' },
  label: { display: 'block', color: 'rgba(255,255,255,0.4)', fontFamily: 'Arial, sans-serif', fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.4rem' },
  input: { width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', padding: '0.75rem 1rem', fontFamily: 'Arial, sans-serif', fontSize: '0.9rem', borderRadius: '2px', outline: 'none', boxSizing: 'border-box' },
  btn: { width: '100%', background: '#3d7a5c', color: '#fff', border: 'none', padding: '0.85rem', borderRadius: '2px', cursor: 'pointer', fontFamily: 'Arial, sans-serif', fontWeight: 'bold', fontSize: '0.85rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginTop: '0.5rem' },
  error: { color: '#F09595', fontFamily: 'Arial, sans-serif', fontSize: '0.85rem', marginBottom: '0.5rem' },
  back: { display: 'block', textAlign: 'center', marginTop: '1.5rem', color: 'rgba(255,255,255,0.3)', fontFamily: 'Arial, sans-serif', fontSize: '0.8rem', textDecoration: 'none' },
};

export default AdminLogin;
