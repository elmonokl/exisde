import EditableText from './EditableText';

const BENEFICIOS = [
  {
    icono: '🛡️',
    idTitulo: 'beneficios.0.titulo',
    idDesc: 'beneficios.0.desc',
    titulo: 'Resistentes al terreno',
    desc: 'Equipos pensados para polvo, golpes, humedad y jornadas largas en faena.',
  },
  {
    icono: '⚡',
    idTitulo: 'beneficios.1.titulo',
    idDesc: 'beneficios.1.desc',
    titulo: 'Batería para jornada completa',
    desc: 'Tablets y celulares con autonomía para capataz, bodega y supervisión en terreno.',
  },
  {
    icono: '🚚',
    idTitulo: 'beneficios.2.titulo',
    idDesc: 'beneficios.2.desc',
    titulo: 'Despacho a la obra',
    desc: 'Coordinamos entrega directo en tu proyecto o retiro en zona metropolitana.',
  },
  {
    icono: '🔧',
    idTitulo: 'beneficios.3.titulo',
    idDesc: 'beneficios.3.desc',
    titulo: 'Asesoría sin tecnicismos',
    desc: 'Te recomendamos el equipo según tu rol: oficina en terreno, topografía o faena.',
  },
];

const BeneficiosObra = () => (
  <section id="beneficios" className="section section-light">
    <div className="section-inner">
      <EditableText id="beneficios.tag" as="p" className="tag" defaultValue="Pensado para construcción" />
      <EditableText
        id="beneficios.titulo"
        as="h2"
        className="titulo-seccion"
        style={{ color: 'var(--dark)' }}
        defaultValue="Tecnología que aguanta la obra"
      />
      <div className="linea-accent" />
      <EditableText
        id="beneficios.sub"
        as="p"
        style={{ color: 'var(--text-muted)', fontFamily: 'Arial, sans-serif', fontSize: '0.95rem', lineHeight: 1.7, maxWidth: '560px', marginBottom: '2rem' }}
        defaultValue="No vendemos tecnología genérica: seleccionamos tablets, celulares y electrodomésticos que realmente funcionan en condiciones de obra."
      />
      <div className="grid-responsive">
        {BENEFICIOS.map((b) => (
          <div key={b.idTitulo} className="card">
            <div style={{ fontSize: '1.75rem', marginBottom: '0.75rem' }}>{b.icono}</div>
            <EditableText
              id={b.idTitulo}
              as="h3"
              style={{ fontFamily: 'Georgia, serif', fontSize: '1.05rem', fontWeight: 'normal', marginBottom: '0.5rem', color: 'var(--dark)' }}
              defaultValue={b.titulo}
            />
            <EditableText
              id={b.idDesc}
              as="p"
              style={{ fontFamily: 'Arial, sans-serif', fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.6 }}
              defaultValue={b.desc}
            />
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default BeneficiosObra;
