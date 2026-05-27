import EditableText from './EditableText';
import { useContentEdit } from '../context/ContentEditContext';

const Footer = () => {
  const { modoEdicion } = useContentEdit();
  const anio = new Date().getFullYear();

  const navegar = (id) => {
    if (modoEdicion) return;
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const navItems = [
    { id: 'footer.nav.beneficios', label: 'Beneficios', section: 'beneficios' },
    { id: 'footer.nav.catalogo', label: 'Catálogo', section: 'catalogo' },
    { id: 'footer.nav.contacto', label: 'Contacto', section: 'contacto' },
  ];

  const categoriasLista = [
    { id: 'footer.cat1', text: 'Tablets para obra' },
    { id: 'footer.cat2', text: 'Celulares resistentes' },
    { id: 'footer.cat3', text: 'Electrodomésticos faena' },
    { id: 'footer.cat4', text: 'Packs por volumen' },
  ];

  const contactoItems = [
    { id: 'footer.contacto.zona', text: '📍 Despacho RM y V región' },
    { id: 'footer.contacto.telefono', text: '📞 +56 9 5428 7706' },
    { id: 'footer.contacto.email', text: '✉️ ventas@techobra.cl' },
    { id: 'footer.contacto.horario', text: '⏰ Lun – Sáb: 09:00 – 19:00' },
  ];

  const linkStyle = {
    background: 'none',
    border: 'none',
    color: 'rgba(255,255,255,0.35)',
    fontFamily: 'Arial, sans-serif',
    fontSize: '0.82rem',
    cursor: 'pointer',
    textAlign: 'left',
    padding: 0,
  };

  const colTitulo = {
    color: 'rgba(255,255,255,0.5)',
    fontFamily: 'Arial, sans-serif',
    fontSize: '0.68rem',
    letterSpacing: '0.15em',
    textTransform: 'uppercase',
    marginBottom: '0.3rem',
  };

  return (
    <footer style={{ background: 'var(--brown-dark)', borderTop: '1px solid rgba(90, 154, 118, 0.3)' }}>
      <div className="footer-grid">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          <EditableText
            id="footer.logo"
            as="p"
            style={{ color: 'var(--green-light)', fontFamily: 'Georgia, serif', fontSize: '1rem', letterSpacing: '0.12em' }}
            defaultValue="TECH OBRA"
          />
          <EditableText
            id="footer.desc"
            as="p"
            style={{ color: 'rgba(255,255,255,0.35)', fontFamily: 'Arial, sans-serif', fontSize: '0.8rem', lineHeight: 1.7, maxWidth: '260px' }}
            defaultValue="Venta personal de tablets, celulares y electrodomésticos seleccionados para construcción y faena."
          />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <EditableText id="footer.col.nav" as="p" style={colTitulo} defaultValue="Navegación" />
          {navItems.map((item) => (
            <button key={item.section} type="button" style={linkStyle} onClick={() => navegar(item.section)}>
              <EditableText id={item.id} as="span" defaultValue={item.label} />
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <EditableText id="footer.col.categorias" as="p" style={colTitulo} defaultValue="Categorías" />
          {categoriasLista.map((s) => (
            <EditableText
              key={s.id}
              id={s.id}
              as="p"
              style={{ color: 'rgba(255,255,255,0.35)', fontFamily: 'Arial, sans-serif', fontSize: '0.82rem' }}
              defaultValue={s.text}
            />
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <EditableText id="footer.col.contacto" as="p" style={colTitulo} defaultValue="Contacto" />
          {contactoItems.map((c) => (
            <EditableText
              key={c.id}
              id={c.id}
              as="p"
              style={{ color: 'rgba(255,255,255,0.35)', fontFamily: 'Arial, sans-serif', fontSize: '0.8rem' }}
              defaultValue={c.text}
            />
          ))}
        </div>
      </div>

      <div className="footer-bottom">
        <EditableText
          id="footer.copyright"
          as="p"
          style={{ color: 'rgba(255,255,255,0.25)', fontFamily: 'Arial, sans-serif', fontSize: '0.75rem' }}
          defaultValue={`© ${anio} Tech Obra — Venta personal. Todos los derechos reservados.`}
        />
        <a
          href="/admin/login"
          style={{ color: 'rgba(255,255,255,0.2)', fontFamily: 'Arial, sans-serif', fontSize: '0.72rem', textDecoration: 'none' }}
          onClick={(e) => modoEdicion && e.preventDefault()}
        >
          Admin
        </a>
      </div>
    </footer>
  );
};

export default Footer;
