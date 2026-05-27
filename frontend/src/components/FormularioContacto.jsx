import { useState } from 'react';
import { contactoService } from '../services/api';
import EditableText from './EditableText';
import { useContentEdit } from '../context/ContentEditContext';
import { TIPOS_COTIZACION } from '../constants';

const estadoInicial = { nombre: '', empresa: '', email: '', telefono: '', tipoProyecto: '', mensaje: '' };

/** Formulario público — envía cotizaciones a POST /api/contacto */
const FormularioContacto = () => {
  const { modoEdicion } = useContentEdit();
  const [form, setForm] = useState(estadoInicial);
  const [enviando, setEnviando] = useState(false);
  const [exito, setExito] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrorMsg('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (modoEdicion) return;
    if (!form.nombre || !form.email || !form.tipoProyecto) {
      setErrorMsg('Completa nombre, correo y qué producto te interesa.');
      return;
    }
    try {
      setEnviando(true);
      await contactoService.enviar(form);
      setExito(true);
      setForm(estadoInicial);
      setTimeout(() => setExito(false), 7000);
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Error al enviar. Inténtalo de nuevo.');
    } finally {
      setEnviando(false);
    }
  };

  return (
    <section id="contacto" className="section section-dark">
      <div className="section-inner contacto-layout">
        <div>
          <EditableText id="contacto.tag" as="p" className="tag" defaultValue="Cotiza sin compromiso" />
          <EditableText
            id="contacto.titulo"
            as="h2"
            className="titulo-seccion"
            style={{ color: '#fff' }}
            defaultValue="¿Qué necesita tu obra?"
          />
          <div className="linea-accent" />
          <EditableText
            id="contacto.sub"
            as="p"
            style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'Arial, sans-serif', fontSize: '0.92rem', lineHeight: 1.7 }}
            defaultValue="Cuéntanos cuántas unidades, para qué rol (capataz, bodega, caseta) y te respondemos con stock y precio. También puedes escribir directo por WhatsApp."
          />
          <div style={{ marginTop: '2rem' }}>
            {[
              { idLabel: 'contacto.info.zona.label', idVal: 'contacto.info.zona.val', icono: '📍', label: 'Zona de despacho', val: 'Región Metropolitana y V región' },
              { idLabel: 'contacto.info.telefono.label', idVal: 'contacto.info.telefono.val', icono: '📞', label: 'WhatsApp / Teléfono', val: '+56 9 5428 7706' },
              { idLabel: 'contacto.info.correo.label', idVal: 'contacto.info.correo.val', icono: '✉️', label: 'Correo', val: 'ventas@techobra.cl' },
              { idLabel: 'contacto.info.horario.label', idVal: 'contacto.info.horario.val', icono: '⏰', label: 'Horario', val: 'Lun – Sáb: 09:00 – 19:00' },
            ].map((item) => (
              <div key={item.idLabel} style={{ display: 'flex', gap: '1rem', marginBottom: '1.25rem', alignItems: 'flex-start' }}>
                <span style={{ fontSize: '1.1rem' }}>{item.icono}</span>
                <div>
                  <EditableText
                    id={item.idLabel}
                    as="p"
                    style={{ color: 'rgba(255,255,255,0.35)', fontFamily: 'Arial, sans-serif', fontSize: '0.7rem', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '0.2rem' }}
                    defaultValue={item.label}
                  />
                  <EditableText
                    id={item.idVal}
                    as="p"
                    style={{ color: 'rgba(255,255,255,0.85)', fontFamily: 'Arial, sans-serif', fontSize: '0.9rem' }}
                    defaultValue={item.val}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-fila-2">
            <Campo label="Nombre *" name="nombre" value={form.nombre} onChange={handleChange} placeholder="Tu nombre" />
            <Campo label="Obra / Empresa" name="empresa" value={form.empresa} onChange={handleChange} placeholder="Nombre de la obra" />
          </div>
          <div className="form-fila-2">
            <Campo label="Correo *" name="email" type="email" value={form.email} onChange={handleChange} placeholder="tu@correo.cl" />
            <Campo label="Teléfono / WhatsApp" name="telefono" value={form.telefono} onChange={handleChange} placeholder="+56 9 XXXX XXXX" />
          </div>
          <div style={{ marginBottom: '1.2rem' }}>
            <label style={labelStyle}>¿Qué buscas? *</label>
            <select name="tipoProyecto" value={form.tipoProyecto} onChange={handleChange} className="input-dark">
              <option value="">Selecciona una opción</option>
              {TIPOS_COTIZACION.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
          <div style={{ marginBottom: '1.2rem' }}>
            <label style={labelStyle}>Detalle del pedido</label>
            <textarea
              name="mensaje"
              value={form.mensaje}
              onChange={handleChange}
              rows={5}
              className="input-dark"
              style={{ resize: 'vertical' }}
              placeholder="Ej: 8 tablets para capataces, entrega en obra Maipú, presupuesto hasta $X..."
            />
          </div>

          {errorMsg && <p style={{ color: '#fca5a5', fontFamily: 'Arial, sans-serif', fontSize: '0.85rem', marginBottom: '0.8rem' }}>{errorMsg}</p>}
          {exito && (
            <p style={{ color: 'var(--green-light)', fontFamily: 'Arial, sans-serif', fontSize: '0.9rem', border: '1px solid rgba(90, 154, 118, 0.5)', padding: '0.8rem 1rem', borderRadius: '6px', marginBottom: '0.8rem' }}>
              ✔ ¡Listo! Te contactaremos pronto con disponibilidad y precio.
            </p>
          )}

          <button type="submit" disabled={enviando || modoEdicion} className="btn-primary" style={{ width: '100%', marginTop: '0.25rem' }}>
            {enviando ? 'Enviando...' : (
              <EditableText id="contacto.btn.enviar" as="span" defaultValue="Enviar cotización" />
            )}
          </button>
          <EditableText
            id="contacto.nota"
            as="p"
            style={{ color: 'rgba(255,255,255,0.25)', fontFamily: 'Arial, sans-serif', fontSize: '0.75rem', marginTop: '0.8rem' }}
            defaultValue="* Respondemos en horario hábil. Para urgencias, usa el botón de WhatsApp."
          />
        </form>
      </div>
    </section>
  );
};

const labelStyle = {
  display: 'block',
  fontFamily: 'Arial, sans-serif',
  fontSize: '0.72rem',
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
  color: 'rgba(255,255,255,0.4)',
  marginBottom: '0.5rem',
};

const Campo = ({ label, name, type = 'text', value, onChange, placeholder }) => (
  <div style={{ marginBottom: '1.2rem' }}>
    <label style={labelStyle}>{label}</label>
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="input-dark"
    />
  </div>
);

export default FormularioContacto;
