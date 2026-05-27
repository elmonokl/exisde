import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { contactoService } from '../services/api';
import { COLORES_ESTADO, ESTADOS_CONTACTO } from '../constants';
import AdminProyectos from './AdminProyectos';
import AdminContactoDetalle from './AdminContactoDetalle';

const TABS = [
  { id: 'contactos', label: '📋 Contactos' },
  { id: 'proyectos', label: '📦 Productos' },
];

const AdminDashboard = () => {
  const { usuario, logout } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState('contactos');
  const [stats, setStats] = useState(null);
  const [contactos, setContactos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [detalleId, setDetalleId] = useState(null);
  const [filtroEstado, setFiltroEstado] = useState('');
  const [pagina, setPagina] = useState(1);
  const [paginacion, setPaginacion] = useState({});

  useEffect(() => {
    if (tab === 'contactos') cargarContactos();
  }, [tab, filtroEstado, pagina]);

  useEffect(() => {
    cargarStats();
  }, []);

  const cargarStats = async () => {
    try {
      const { data } = await contactoService.stats();
      setStats(data.data);
    } catch (err) { console.error(err); }
  };

  const cargarContactos = async () => {
    try {
      setCargando(true);
      const params = { limit: 15, page: pagina };
      if (filtroEstado) params.estado = filtroEstado;
      const { data } = await contactoService.obtenerTodos(params);
      setContactos(data.data);
      setPaginacion(data.pagination || {});
    } catch (err) { console.error(err); }
    finally { setCargando(false); }
  };

  const cambiarEstado = async (id, estado, e) => {
    e.stopPropagation();
    try {
      await contactoService.actualizar(id, { estado });
      setContactos((prev) => prev.map((c) => c._id === id ? { ...c, estado } : c));
      cargarStats();
    } catch (err) { console.error(err); }
  };

  const handleLogout = () => { logout(); navigate('/admin/login'); };

  // Vista detalle
  if (detalleId) {
    return (
      <div style={es.wrap}>
        <Sidebar tab={tab} setTab={(t) => { setTab(t); setDetalleId(null); }} usuario={usuario} onLogout={handleLogout} />
        <main style={es.main}>
          <AdminContactoDetalle id={detalleId} onVolver={() => { setDetalleId(null); cargarContactos(); cargarStats(); }} />
        </main>
      </div>
    );
  }

  return (
    <div style={es.wrap}>
      <Sidebar tab={tab} setTab={setTab} usuario={usuario} onLogout={handleLogout} />

      <main style={es.main}>
        {/* Stats siempre visibles */}
        {stats && (
          <div style={es.statsGrid}>
            {[
              { label: 'Total solicitudes', val: stats.total, color: '#1a1a1a' },
              { label: 'Pendientes', val: stats.pendientes, color: '#8b6914' },
              { label: 'Contactados', val: stats.contactados, color: '#5DCAA5' },
              { label: 'Sin leer', val: stats.noLeidos, color: '#85B7EB' },
            ].map((s) => (
              <div key={s.label} style={es.statCard}>
                <p style={es.statLabel}>{s.label}</p>
                <p style={{ ...es.statNum, color: s.color }}>{s.val}</p>
              </div>
            ))}
          </div>
        )}

        {/* Tabs */}
        <div style={es.tabs}>
          {TABS.map((t) => (
            <button key={t.id} style={{ ...es.tab, ...(tab === t.id ? es.tabActivo : {}) }} onClick={() => setTab(t.id)}>
              {t.label}
            </button>
          ))}
        </div>

        {/* CONTACTOS */}
        {tab === 'contactos' && (
          <>
            {/* Filtros */}
            <div style={es.filtros}>
              <span style={es.filtrosLabel}>Filtrar por estado:</span>
              {['', ...ESTADOS_CONTACTO].map((e) => (
                <button key={e} style={{ ...es.filtroBtn, ...(filtroEstado === e ? es.filtroBtnActivo : {}) }}
                  onClick={() => { setFiltroEstado(e); setPagina(1); }}>
                  {e === '' ? 'Todos' : e.replace('_', ' ')}
                </button>
              ))}
            </div>

            {cargando
              ? <p style={es.msg}>Cargando...</p>
              : (
                <>
                  <div style={es.tableWrap}>
                    <table style={es.table}>
                      <thead>
                        <tr>
                          {['', 'Nombre / Empresa', 'Email', 'Tipo de proyecto', 'Estado', 'Fecha'].map((h) => (
                            <th key={h} style={es.th}>{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {contactos.length === 0 && (
                          <tr><td colSpan={6} style={{ ...es.td, textAlign: 'center', color: '#bbb', padding: '3rem' }}>Sin resultados</td></tr>
                        )}
                        {contactos.map((c) => (
                          <tr key={c._id} style={{ ...es.tr, cursor: 'pointer', background: c.leido ? '#fff' : 'rgba(61,122,92,0.06)' }}
                            onClick={() => setDetalleId(c._id)}>
                            <td style={{ ...es.td, width: '8px', paddingRight: 0 }}>
                              {!c.leido && <div style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#3d7a5c' }} />}
                            </td>
                            <td style={es.td}>
                              <span style={{ fontWeight: c.leido ? 400 : 600 }}>{c.nombre}</span>
                              {c.empresa && <span style={{ display: 'block', fontSize: '0.75rem', color: '#aaa' }}>{c.empresa}</span>}
                            </td>
                            <td style={es.td}>{c.email}</td>
                            <td style={es.td}>{c.tipoProyecto}</td>
                            <td style={es.td} onClick={(e) => e.stopPropagation()}>
                              <select
                                value={c.estado}
                                onChange={(ev) => cambiarEstado(c._id, ev.target.value, ev)}
                                style={{ ...es.estadoSelect, borderColor: COLORES_ESTADO[c.estado], background: COLORES_ESTADO[c.estado] + '18' }}
                              >
                                {ESTADOS_CONTACTO.map((k) => <option key={k} value={k}>{k.replace('_', ' ')}</option>)}
                              </select>
                            </td>
                            <td style={es.td}>{new Date(c.createdAt).toLocaleDateString('es-CL')}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Paginación */}
                  {paginacion.pages > 1 && (
                    <div style={es.paginacion}>
                      <button style={es.btnPag} disabled={pagina <= 1} onClick={() => setPagina(p => p - 1)}>← Anterior</button>
                      <span style={es.paginaInfo}>Página {pagina} de {paginacion.pages}</span>
                      <button style={es.btnPag} disabled={pagina >= paginacion.pages} onClick={() => setPagina(p => p + 1)}>Siguiente →</button>
                    </div>
                  )}
                </>
              )}
          </>
        )}

        {/* PROYECTOS */}
        {tab === 'proyectos' && <AdminProyectos />}
      </main>
    </div>
  );
};

const Sidebar = ({ tab, setTab, usuario, onLogout }) => (
  <aside style={es.sidebar}>
    <div style={es.sidebarLogo}>
      TECH OBRA<br />
      <span style={{ color: '#666', fontSize: '0.7rem', letterSpacing: '0.05em' }}>Panel Admin</span>
    </div>
    <nav style={{ padding: '0.75rem 0', flex: 1 }}>
      {TABS.map((t) => (
        <button key={t.id}
          style={{ ...es.navItem, ...(tab === t.id ? es.navActivo : {}) }}
          onClick={() => setTab(t.id)}>
          {t.label}
        </button>
      ))}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', margin: '1rem 0' }} />
      <a href="/" target="_blank" rel="noopener noreferrer" style={es.navLink}>🌐 Ver sitio web</a>
    </nav>
    <div style={es.sidebarFooter}>
      <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.78rem', marginBottom: '0.6rem' }}>
        {usuario?.nombre}<br />
        <span style={{ color: 'rgba(255,255,255,0.25)', fontSize: '0.7rem' }}>{usuario?.rol}</span>
      </p>
      <button style={es.logoutBtn} onClick={onLogout}>Cerrar sesión</button>
    </div>
  </aside>
);

const es = {
  wrap: { display: 'flex', minHeight: '100vh', background: '#f5f4f0', fontFamily: 'Arial, sans-serif' },
  sidebar: { width: '220px', background: '#4a4a4a', display: 'flex', flexDirection: 'column', flexShrink: 0 },
  sidebarLogo: { color: '#c4a77d', fontFamily: 'Georgia, serif', fontSize: '0.95rem', letterSpacing: '0.12em', padding: '1.5rem 1.25rem', borderBottom: '1px solid rgba(255,255,255,0.06)' },
  navItem: { display: 'block', width: '100%', background: 'none', border: 'none', color: 'rgba(255,255,255,0.55)', padding: '0.7rem 1.25rem', textAlign: 'left', cursor: 'pointer', fontSize: '0.85rem' },
  navActivo: { color: '#5a9a76', background: 'rgba(61,122,92,0.15)', borderLeft: '2px solid #3d7a5c' },
  navLink: { display: 'block', padding: '0.7rem 1.25rem', color: 'rgba(255,255,255,0.35)', fontSize: '0.82rem', textDecoration: 'none' },
  sidebarFooter: { padding: '1.25rem', borderTop: '1px solid rgba(255,255,255,0.06)' },
  logoutBtn: { background: 'none', border: '1px solid rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.4)', padding: '0.4rem 0.8rem', borderRadius: '2px', cursor: 'pointer', fontSize: '0.75rem', width: '100%' },
  main: { flex: 1, padding: '2rem 2.5rem', overflowX: 'auto' },
  statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '1rem', marginBottom: '1.5rem' },
  statCard: { background: '#fff', border: '1px solid #e0ddd4', borderRadius: '4px', padding: '1rem 1.25rem' },
  statLabel: { fontSize: '0.7rem', color: '#aaa', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.4rem' },
  statNum: { fontSize: '1.75rem', fontFamily: 'Georgia, serif' },
  tabs: { display: 'flex', gap: 0, marginBottom: '1.5rem', borderBottom: '2px solid #e0ddd4' },
  tab: { background: 'none', border: 'none', borderBottom: '2px solid transparent', marginBottom: '-2px', padding: '0.6rem 1.2rem', cursor: 'pointer', fontFamily: 'Arial, sans-serif', fontSize: '0.85rem', color: '#888' },
  tabActivo: { borderBottomColor: '#3d7a5c', color: '#1a1a1a', fontWeight: 600 },
  filtros: { display: 'flex', gap: '0.5rem', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap' },
  filtrosLabel: { fontSize: '0.75rem', color: '#999', marginRight: '0.25rem' },
  filtroBtn: { background: '#fff', border: '1px solid #e0ddd4', color: '#777', padding: '0.3rem 0.75rem', borderRadius: '2px', cursor: 'pointer', fontSize: '0.78rem' },
  filtroBtnActivo: { background: '#3d7a5c', border: '1px solid #3d7a5c', color: '#fff' },
  msg: { color: '#aaa', fontFamily: 'Arial, sans-serif', padding: '2rem 0' },
  tableWrap: { background: '#fff', border: '1px solid #e0ddd4', borderRadius: '4px', overflow: 'auto' },
  table: { width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' },
  th: { padding: '0.8rem 1rem', textAlign: 'left', fontWeight: 'normal', fontSize: '0.7rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#aaa', borderBottom: '1px solid #e0ddd4', whiteSpace: 'nowrap' },
  tr: { borderBottom: '1px solid #f0ede8', transition: 'background 0.12s' },
  td: { padding: '0.8rem 1rem', color: '#333', verticalAlign: 'middle' },
  estadoSelect: { border: '1px solid', padding: '0.25rem 0.5rem', borderRadius: '2px', fontSize: '0.78rem', cursor: 'pointer' },
  paginacion: { display: 'flex', alignItems: 'center', gap: '1rem', justifyContent: 'center', marginTop: '1.5rem' },
  btnPag: { background: '#fff', border: '1px solid #e0ddd4', color: '#555', padding: '0.45rem 1rem', borderRadius: '2px', cursor: 'pointer', fontSize: '0.82rem' },
  paginaInfo: { color: '#888', fontSize: '0.82rem' },
};

export default AdminDashboard;
