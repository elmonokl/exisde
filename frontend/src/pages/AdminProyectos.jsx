import { useState, useEffect } from 'react';
import { proyectoService } from '../services/api';
import { CATEGORIAS_PRODUCTO } from '../constants';

const formVacio = {
  titulo: '', descripcion: '', categoria: '', ubicacion: '',
  metros: '', anio: '', destacado: false, orden: 0,
};

const AdminProyectos = () => {
  const [proyectos, setProyectos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState(formVacio);
  const [editandoId, setEditandoId] = useState(null);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => { cargar(); }, []);

  const cargar = async () => {
    try {
      setCargando(true);
      const { data } = await proyectoService.obtenerTodos({ limit: 50 });
      setProyectos(data.data);
    } catch { setError('No se pudieron cargar los proyectos.'); }
    finally { setCargando(false); }
  };

  const abrirCrear = () => { setForm(formVacio); setEditandoId(null); setModal(true); setError(''); };
  const abrirEditar = (p) => {
    setForm({ titulo: p.titulo, descripcion: p.descripcion, categoria: p.categoria,
      ubicacion: p.ubicacion, metros: p.metros || '', anio: p.anio || '',
      destacado: p.destacado, orden: p.orden });
    setEditandoId(p._id);
    setModal(true);
    setError('');
  };

  const cerrar = () => { setModal(false); setEditandoId(null); setForm(formVacio); };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const guardar = async (e) => {
    e.preventDefault();
    if (!form.titulo || !form.categoria || !form.ubicacion) {
      setError('Título, categoría y ubicación son obligatorios.');
      return;
    }
    try {
      setGuardando(true);
      const payload = { ...form, metros: form.metros ? Number(form.metros) : undefined, anio: form.anio ? Number(form.anio) : undefined };
      if (editandoId) {
        await proyectoService.actualizar(editandoId, payload);
      } else {
        await proyectoService.crear(payload);
      }
      cerrar();
      await cargar();
    } catch (err) {
      setError(err.response?.data?.message || 'Error al guardar.');
    } finally {
      setGuardando(false);
    }
  };

  const eliminar = async (id, titulo) => {
    if (!window.confirm(`¿Eliminar el proyecto "${titulo}"?`)) return;
    try {
      await proyectoService.eliminar(id);
      await cargar();
    } catch { alert('No se pudo eliminar.'); }
  };

  return (
    <div>
      <div style={es.cabecera}>
        <h2 style={es.titulo}>Proyectos</h2>
        <button style={es.btnPrimario} onClick={abrirCrear}>+ Nuevo proyecto</button>
      </div>

      {error && <p style={es.errorGlobal}>{error}</p>}
      {cargando && <p style={es.msg}>Cargando...</p>}

      {!cargando && (
        <div style={es.tableWrap}>
          <table style={es.table}>
            <thead>
              <tr>
                {['Título', 'Categoría', 'Ubicación', 'Metros', 'Año', 'Destacado', 'Acciones'].map((h) => (
                  <th key={h} style={es.th}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {proyectos.map((p) => (
                <tr key={p._id} style={es.tr}>
                  <td style={es.td}><strong style={{ fontWeight: 500 }}>{p.titulo}</strong></td>
                  <td style={es.td}><span style={es.badge}>{p.categoria}</span></td>
                  <td style={es.td}>{p.ubicacion}</td>
                  <td style={es.td}>{p.metros ? `${p.metros.toLocaleString()} m²` : '—'}</td>
                  <td style={es.td}>{p.anio || '—'}</td>
                  <td style={es.td}>{p.destacado ? '⭐' : '—'}</td>
                  <td style={es.td}>
                    <button style={es.btnEdit} onClick={() => abrirEditar(p)}>Editar</button>
                    <button style={es.btnDel} onClick={() => eliminar(p._id, p.titulo)}>Eliminar</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal */}
      {modal && (
        <div style={es.overlay} onClick={cerrar}>
          <div style={es.modal} onClick={(e) => e.stopPropagation()}>
            <div style={es.modalHead}>
              <h3 style={es.modalTitulo}>{editandoId ? 'Editar producto' : 'Nuevo producto'}</h3>
              <button style={es.btnCerrar} onClick={cerrar}>✕</button>
            </div>

            <form onSubmit={guardar} noValidate>
              <CampoModal label="Título *" name="titulo" value={form.titulo} onChange={handleChange} />
              <CampoModal label="Descripción *" name="descripcion" value={form.descripcion} onChange={handleChange} textarea />

              <div style={es.filaModal}>
                <div style={es.grupoModal}>
                  <label style={es.label}>Categoría *</label>
                  <select name="categoria" value={form.categoria} onChange={handleChange} style={es.input}>
                    <option value="">Selecciona</option>
                    {CATEGORIAS_PRODUCTO.map((c) => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <CampoModal label="Uso en obra *" name="ubicacion" value={form.ubicacion} onChange={handleChange} placeholder="Ej: Capataz, caseta, bodega" />
              </div>

              <div style={es.filaModal}>
                <CampoModal label="Precio referencia (CLP)" name="metros" type="number" value={form.metros} onChange={handleChange} />
                <CampoModal label="Año modelo (opc.)" name="anio" type="number" value={form.anio} onChange={handleChange} />
              </div>

              <div style={es.filaModal}>
                <CampoModal label="Orden" name="orden" type="number" value={form.orden} onChange={handleChange} />
                <div style={es.grupoModal}>
                  <label style={es.label}>&nbsp;</label>
                  <label style={es.checkLabel}>
                    <input type="checkbox" name="destacado" checked={form.destacado} onChange={handleChange} style={{ marginRight: '0.5rem' }} />
                    Producto destacado
                  </label>
                </div>
              </div>

              {error && <p style={es.errorModal}>{error}</p>}

              <div style={es.modalFooter}>
                <button type="button" style={es.btnSecundario} onClick={cerrar}>Cancelar</button>
                <button type="submit" disabled={guardando} style={es.btnPrimario}>
                  {guardando ? 'Guardando...' : editandoId ? 'Guardar cambios' : 'Crear proyecto'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

const CampoModal = ({ label, name, type = 'text', value, onChange, textarea }) => (
  <div style={es.grupoModal}>
    <label style={es.label}>{label}</label>
    {textarea
      ? <textarea name={name} value={value} onChange={onChange} rows={3} style={{ ...es.input, resize: 'vertical' }} />
      : <input type={type} name={name} value={value} onChange={onChange} style={es.input} />
    }
  </div>
);

const es = {
  cabecera: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' },
  titulo: { fontFamily: 'Georgia, serif', fontSize: '1.3rem', fontWeight: 'normal', color: '#1a1a1a' },
  btnPrimario: { background: '#3d7a5c', color: '#fff', border: 'none', padding: '0.6rem 1.2rem', borderRadius: '2px', cursor: 'pointer', fontFamily: 'Arial, sans-serif', fontSize: '0.82rem', fontWeight: 'bold', letterSpacing: '0.05em' },
  btnSecundario: { background: 'transparent', color: '#666', border: '1px solid #ddd', padding: '0.6rem 1.2rem', borderRadius: '2px', cursor: 'pointer', fontFamily: 'Arial, sans-serif', fontSize: '0.82rem' },
  btnEdit: { background: 'none', border: '1px solid #3d7a5c', color: '#3d7a5c', padding: '0.3rem 0.7rem', borderRadius: '2px', cursor: 'pointer', fontSize: '0.78rem', marginRight: '0.4rem' },
  btnDel: { background: 'none', border: '1px solid #e08080', color: '#e08080', padding: '0.3rem 0.7rem', borderRadius: '2px', cursor: 'pointer', fontSize: '0.78rem' },
  btnCerrar: { background: 'none', border: 'none', fontSize: '1.1rem', cursor: 'pointer', color: '#888' },
  msg: { color: '#888', fontFamily: 'Arial, sans-serif' },
  errorGlobal: { color: '#e08080', fontFamily: 'Arial, sans-serif', fontSize: '0.85rem', marginBottom: '1rem' },
  errorModal: { color: '#e08080', fontFamily: 'Arial, sans-serif', fontSize: '0.85rem', marginBottom: '0.5rem' },
  badge: { background: 'rgba(61,122,92,0.1)', color: '#3d7a5c', border: '1px solid rgba(61,122,92,0.35)', padding: '0.2rem 0.6rem', borderRadius: '2px', fontFamily: 'Arial, sans-serif', fontSize: '0.75rem' },
  tableWrap: { background: '#fff', border: '1px solid #e0ddd4', borderRadius: '4px', overflow: 'auto' },
  table: { width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' },
  th: { padding: '0.85rem 1rem', textAlign: 'left', fontWeight: 'normal', fontSize: '0.72rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#888', borderBottom: '1px solid #e0ddd4', whiteSpace: 'nowrap' },
  tr: { borderBottom: '1px solid #f0ede8' },
  td: { padding: '0.85rem 1rem', color: '#333', verticalAlign: 'middle' },
  overlay: { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.45)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' },
  modal: { background: '#fff', borderRadius: '4px', width: '100%', maxWidth: '600px', maxHeight: '90vh', overflowY: 'auto', padding: '2rem' },
  modalHead: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' },
  modalTitulo: { fontFamily: 'Georgia, serif', fontSize: '1.2rem', fontWeight: 'normal', color: '#1a1a1a' },
  modalFooter: { display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid #f0ede8' },
  filaModal: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' },
  grupoModal: { marginBottom: '1rem' },
  label: { display: 'block', fontFamily: 'Arial, sans-serif', fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#888', marginBottom: '0.4rem' },
  input: { width: '100%', background: '#fafafa', border: '1px solid #e0ddd4', color: '#1a1a1a', padding: '0.7rem 0.9rem', fontFamily: 'Arial, sans-serif', fontSize: '0.88rem', borderRadius: '2px', outline: 'none', boxSizing: 'border-box' },
  checkLabel: { display: 'flex', alignItems: 'center', fontFamily: 'Arial, sans-serif', fontSize: '0.88rem', color: '#333', paddingTop: '0.4rem', cursor: 'pointer' },
};

export default AdminProyectos;
