import EditableText from './EditableText';
import { useContentEdit } from '../context/ContentEditContext';

const BADGES = [
  { id: 'hero.badge1', text: '📱 Tablets' },
  { id: 'hero.badge2', text: '📲 Celulares' },
  { id: 'hero.badge3', text: '🔌 Electrodomésticos' },
];

const Hero = () => {
  const { modoEdicion } = useContentEdit();

  const navegar = (id) => {
    if (modoEdicion) return;
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero-section">
      <div className="hero-inner section-inner">
        <div className="hero-badges">
          {BADGES.map((b) => (
            <span key={b.id} className="hero-badge">
              <EditableText id={b.id} as="span" defaultValue={b.text} />
            </span>
          ))}
        </div>

        <EditableText
          id="hero.tag"
          as="p"
          className="tag"
          defaultValue="Venta personal · Tecnología para obra"
        />

        <h1 className="hero-h1">
          <EditableText id="hero.h1.parte1" as="span" defaultValue="Equipa tu faena con " />
          <em className="hero-highlight">
            <EditableText id="hero.h1.destacado" as="span" defaultValue="tecnología resistente" />
          </em>
          <br />
          <EditableText id="hero.h1.parte2" as="span" defaultValue="para el día a día en obra" />
        </h1>

        <EditableText
          id="hero.subtitulo"
          as="p"
          className="hero-sub"
          defaultValue="Tablets, celulares y electrodomésticos seleccionados para capataces, bodegas, oficinas en terreno y casetas. Cotiza por WhatsApp o formulario."
        />

        <div className="hero-btns">
          <button type="button" className="btn-primary" onClick={() => navegar('contacto')}>
            <EditableText id="hero.btn.cotizar" as="span" defaultValue="Pedir cotización" />
          </button>
          <button type="button" className="btn-outline-light" onClick={() => navegar('catalogo')}>
            <EditableText id="hero.btn.proyectos" as="span" defaultValue="Ver catálogo" />
          </button>
        </div>

        <div className="hero-stats">
          {[
            { idNum: 'hero.stat1.num', idLabel: 'hero.stat1.label', num: '+150', label: 'Equipos vendidos' },
            { idNum: 'hero.stat2.num', idLabel: 'hero.stat2.label', num: '48h', label: 'Respuesta cotización' },
            { idNum: 'hero.stat3.num', idLabel: 'hero.stat3.label', num: '100%', label: 'Enfoque en obra' },
          ].map((s) => (
            <div key={s.idNum}>
              <EditableText id={s.idNum} as="div" className="hero-stat-num" defaultValue={s.num} />
              <EditableText id={s.idLabel} as="div" className="hero-stat-label" defaultValue={s.label} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
