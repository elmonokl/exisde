import { useState, useEffect } from 'react';
import { contactoService } from '../services/api';
import { COLORES_ESTADO, ETIQUETAS_ESTADO, ESTADOS_CONTACTO } from '../constants';

const AdminContactoDetalle = ({ id, onVolver }) => {
  const [contacto, setContacto] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [notas, setNotas] = useState('');
  const [guardando, setGuardando] = useState(false);
  const [exito, setExito] = useState(false);

  useEffect(() => {
    const cargar = async () => {
      try {
        const { data } = await contactoService.obtenerPorId(id);
        setContacto(data.data);
        setNotas(data.data.notasInternas || '');
      } catch (err) {
        console.error(err);
      } finally {
        setCargando(false);
      }
    };
    cargar();
  }, [id]);

  const cambiarEstado = async (estado) => {
    try {
      const { data } = await contactoService.actualizar(id, { estado });
      setContacto(data.data);
    } catch (err) { console.error(err); }
  };

  const guardarNotas = async () => {
    try {
      setGuardando(true);
      await contactoService.actualizar(id, { notasInternas: notas });
      setExito(true);
      setTimeout(() => setExito(false), 3000);
    } catch (err) { console.error(err); }
    finally { setGuardando(false); }
  };

  if (cargando) return <p style={es.msg}>Cargando contacto...</p>;
  if (!contacto) return <p style={es.msg}>No encontrado.</p>;

  const estadoKey = contacto.estado || 'pendiente';
  const estadoColor = COLORES_ESTADO[estadoKey] || COLORES_ESTADO.pendiente;
  const estadoLabel = ETIQUETAS_ESTADO[estadoKey] || estadoKey;

  return (
    <div>
      <button style={es.btnVolver} onClick={onVolver}>← Volver a la lista</button>

      <div style={es.grid}>
        {/* Info principal */}
        <div style={es.card}>
          <h3 style={es.cardTitulo}>Información del contacto</h3>
          <div style={es.linea} />
          {[
            { label: 'Nombre', val: contacto.nombre },
            { label: 'Empresa', val: contacto.empresa || '—' },
            { label: 'Email', val: contacto.email },
            { label: 'Teléfono', val: contacto.telefono || '—' },
            { label: 'Tipo de proyecto', val: contacto.tipoProyecto },
            { label: 'Fecha de solicitud', val: new Date(contacto.createdAt).toLocaleString('es-CL') },
          ].map((item) => (
            <div key={item.label} style={es.campo}>
              <p style={es.campoLabel}>{item.label}</p>
              <p style={es.campoVal}>{item.val}</p>
            </div>
          ))}

          <div style={es.campo}>
            <p style={es.campoLabel}>Mensaje</p>
            <p style={{ ...es.campoVal, lineHeight: 1.65, whiteSpace: 'pre-wrap' }}>
              {contacto.mensaje || '—'}
            </p>
          </div>
        </div>

        {/* Panel derecho */}
        <div>
          {/* Estado */}
          <div style={es.card}>
            <h3 style={es.cardTitulo}>Estado de la solicitud</h3>
            <div style={es.linea} />
            <div style={es.estadoActual}>
              <span style={{ ...es.badge, background: estadoColor + '22', borderColor: estadoColor, color: estadoColor }}>
                {estadoLabel}
              </span>
            </div>
            <div style={es.estadoBtns}>
              {ESTADOS_CONTACTO.map((key) => (
                <button
                  key={key}
                  type="button"
                  style={{
                    ...es.btnEstado,
                    ...(contacto.estado === key
                      ? { background: COLORES_ESTADO[key] + '22', borderColor: COLORES_ESTADO[key], color: '#333' }
                      : {}),
                  }}
                  onClick={() => cambiarEstado(key)}
                >
                  {ETIQUETAS_ESTADO[key]}
                </button>
              ))}
            </div>
          </div>

          {/* Acciones rápidas */}
          <div style={es.card}>
            <h3 style={es.cardTitulo}>Acciones rápidas</h3>
            <div style={es.linea} />
            <a href={`mailto:${contacto.email}?subject=Re: Solicitud de cotización - ${contacto.tipoProyecto}`}
              style={es.btnAccion}>
              ✉️ Responder por email
            </a>
            {contacto.telefono && (
              <a href={`https://wa.me/${contacto.telefono.replace(/\D/g, '')}?text=Hola ${contacto.nombre}, te contactamos de Tech Obra.`}
                target="_blank" rel="noopener noreferrer" style={{ ...es.btnAccion, marginTop: '0.5rem' }}>
                💬 Contactar por WhatsApp
              </a>
            )}
          </div>

          {/* Notas internas */}
          <div style={es.card}>
            <h3 style={es.cardTitulo}>Notas internas</h3>
            <div style={es.linea} />
            <textarea
              value={notas}
              onChange={(e) => setNotas(e.target.value)}
              rows={5}
              placeholder="Agrega notas internas sobre este contacto..."
              style={es.textarea}
            />
            {exito && <p style={es.exitoMsg}>✔ Notas guardadas</p>}
            <button style={es.btnGuardar} onClick={guardarNotas} disabled={guardando}>
              {guardando ? 'Guardando...' : 'Guardar notas'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const es = {
  btnVolver: { background: 'none', border: 'none', color: '#3d7a5c', cursor: 'pointer', fontFamily: 'Arial, sans-serif', fontSize: '0.85rem', marginBottom: '1.5rem', padding: 0 },
  grid: { display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '1.5rem', alignItems: 'start' },
  card: { background: '#fff', border: '1px solid #e0ddd4', borderRadius: '4px', padding: '1.5rem', marginBottom: '1.5rem' },
  cardTitulo: { fontFamily: 'Georgia, serif', fontSize: '1rem', fontWeight: 'normal', color: '#1a1a1a', marginBottom: '0.3rem' },
  linea: { width: '30px', height: '2px', background: '#3d7a5c', margin: '0.75rem 0 1.25rem' },
  campo: { marginBottom: '1.1rem' },
  campoLabel: { fontFamily: 'Arial, sans-serif', fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#aaa', marginBottom: '0.25rem' },
  campoVal: { fontFamily: 'Arial, sans-serif', fontSize: '0.9rem', color: '#333' },
  estadoActual: { marginBottom: '1rem' },
  badge: { border: '1px solid', padding: '0.3rem 0.8rem', borderRadius: '2px', fontFamily: 'Arial, sans-serif', fontSize: '0.8rem' },
  estadoBtns: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' },
  btnEstado: { background: '#fafafa', border: '1px solid #e0ddd4', color: '#666', padding: '0.5rem', borderRadius: '2px', cursor: 'pointer', fontFamily: 'Arial, sans-serif', fontSize: '0.78rem' },
  btnAccion: { display: 'block', textAlign: 'center', padding: '0.7rem 1rem', border: '1px solid #e0ddd4', borderRadius: '2px', fontFamily: 'Arial, sans-serif', fontSize: '0.82rem', color: '#333', textDecoration: 'none', background: '#fafafa' },
  textarea: { width: '100%', background: '#fafafa', border: '1px solid #e0ddd4', color: '#333', padding: '0.75rem', fontFamily: 'Arial, sans-serif', fontSize: '0.87rem', borderRadius: '2px', outline: 'none', resize: 'vertical', boxSizing: 'border-box', marginBottom: '0.75rem' },
  btnGuardar: { background: '#3d7a5c', color: '#fff', border: 'none', padding: '0.6rem 1.2rem', borderRadius: '2px', cursor: 'pointer', fontFamily: 'Arial, sans-serif', fontSize: '0.82rem', width: '100%' },
  exitoMsg: { color: '#5DCAA5', fontFamily: 'Arial, sans-serif', fontSize: '0.82rem', marginBottom: '0.5rem' },
  msg: { color: '#888', fontFamily: 'Arial, sans-serif' },
};

export default AdminContactoDetalle;
