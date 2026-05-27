import { useState } from 'react';
import EditableText from './EditableText';
import { useContentEdit } from '../context/ContentEditContext';

const Navbar = () => {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const { modoEdicion } = useContentEdit();

  const navegar = (id) => {
    if (modoEdicion) return;
    setMenuAbierto(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const navItems = [
    { id: 'nav.beneficios', label: 'Beneficios', section: 'beneficios' },
    { id: 'nav.catalogo', label: 'Catálogo', section: 'catalogo' },
    { id: 'nav.contacto', label: 'Contacto', section: 'contacto' },
  ];

  return (
    <nav className="nav-bar">
      <EditableText
        id="nav.logo"
        as="div"
        className="nav-logo"
        defaultValue="TECH OBRA"
      />

      <button
        type="button"
        className="nav-hamburger"
        onClick={() => !modoEdicion && setMenuAbierto(!menuAbierto)}
        aria-label="Abrir menú"
        aria-expanded={menuAbierto}
      >
        {menuAbierto ? '✕' : '☰'}
      </button>

      <div className={`nav-links${menuAbierto ? ' nav-open' : ''}`}>
        {navItems.map((item) => (
          <button key={item.section} type="button" className="nav-link-btn" onClick={() => navegar(item.section)}>
            <EditableText id={item.id} as="span" defaultValue={item.label} />
          </button>
        ))}
        <button type="button" className="nav-cta" onClick={() => navegar('contacto')}>
          <EditableText id="nav.cta" as="span" defaultValue="Cotizar" />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
