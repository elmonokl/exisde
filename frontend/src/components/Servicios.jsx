import EditableText from './EditableText';

const CATEGORIAS = [
  {
    icono: '📱',
    idTitulo: 'servicios.0.titulo',
    idDesc: 'servicios.0.desc',
    titulo: 'Tablets para obra',
    desc: 'Planos, checklists, fotos de avance y reportes en terreno. Pantallas legibles bajo sol y carcasas reforzadas.',
  },
  {
    icono: '📲',
    idTitulo: 'servicios.1.titulo',
    idDesc: 'servicios.1.desc',
    titulo: 'Celulares resistentes',
    desc: 'Comunicación con capataz y bodega. Modelos con buena señal, batería extendida y protección ante golpes.',
  },
  {
    icono: '☕',
    idTitulo: 'servicios.2.titulo',
    idDesc: 'servicios.2.desc',
    titulo: 'Electrodomésticos faena',
    desc: 'Microondas, hervidores, refrigeradores compactos y más para caseta, comedor o oficina en terreno.',
  },
  {
    icono: '📦',
    idTitulo: 'servicios.3.titulo',
    idDesc: 'servicios.3.desc',
    titulo: 'Packs por rol',
    desc: 'Armamos combos para capataz, topografía, administración de obra o bodega según tu presupuesto.',
  },
  {
    icono: '🛠️',
    idTitulo: 'servicios.4.titulo',
    idDesc: 'servicios.4.desc',
    titulo: 'Accesorios y soporte',
    desc: 'Fundas, vidrios templados, cargadores industriales y configuración básica lista para usar.',
  },
  {
    icono: '💬',
    idTitulo: 'servicios.5.titulo',
    idDesc: 'servicios.5.desc',
    titulo: 'Cotización directa',
    desc: 'Sin formularios eternos: cuéntanos cuántas unidades necesitas y te respondemos con stock y precio.',
  },
];

const Servicios = () => (
  <section id="servicios" className="section section-white">
    <div className="section-inner">
      <EditableText id="servicios.tag" as="p" className="tag" defaultValue="Qué vendemos" />
      <EditableText
        id="servicios.titulo"
        as="h2"
        className="titulo-seccion"
        style={{ color: 'var(--dark)' }}
        defaultValue="Categorías para tu obra"
      />
      <div className="linea-accent" />
      <EditableText
        id="servicios.sub"
        as="p"
        style={{ color: 'var(--text-muted)', fontFamily: 'Arial, sans-serif', fontSize: '0.95rem', lineHeight: 1.7, maxWidth: '560px', marginBottom: '2.5rem' }}
        defaultValue="Todo lo que ofrecemos está pensado para faena, caseta y oficina en terreno — no es catálogo genérico de retail."
      />
      <div className="grid-responsive">
        {CATEGORIAS.map((s) => (
          <div key={s.idTitulo} className="card">
            <div style={{ fontSize: '1.75rem', marginBottom: '0.75rem' }}>{s.icono}</div>
            <EditableText
              id={s.idTitulo}
              as="h3"
              style={{ fontFamily: 'Georgia, serif', fontSize: '1.05rem', fontWeight: 'normal', marginBottom: '0.5rem', color: 'var(--dark)' }}
              defaultValue={s.titulo}
            />
            <EditableText
              id={s.idDesc}
              as="p"
              style={{ fontFamily: 'Arial, sans-serif', fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.6 }}
              defaultValue={s.desc}
            />
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Servicios;
