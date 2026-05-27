import { useState, useEffect } from 'react';
import { proyectoService } from '../services/api';
import EditableText from './EditableText';
import {
  CATEGORIAS_FILTRO,
  ICONOS_CATEGORIA,
  COLORES_CATEGORIA,
} from '../constants';

const formatearPrecio = (metros) => {
  if (!metros || metros <= 0) return null;
  return new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP', maximumFractionDigits: 0 }).format(metros);
};

/** Catálogo público de productos — consume GET /api/proyectos */
const GaleriaProyectos = () => {
  const [productos, setProductos] = useState([]);
  const [filtro, setFiltro] = useState('Todos');
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const cargar = async () => {
      try {
        setCargando(true);
        const { data } = await proyectoService.obtenerTodos({ limit: 50 });
        setProductos(data.data);
      } catch {
        setError('No se pudo cargar el catálogo. Verifica que el servidor esté activo.');
      } finally {
        setCargando(false);
      }
    };
    cargar();
  }, []);

  const productosFiltrados =
    filtro === 'Todos' ? productos : productos.filter((p) => p.categoria === filtro);

  return (
    <section id="catalogo" className="section section-light">
      <div className="section-inner">
        <EditableText id="catalogo.tag" as="p" className="tag" defaultValue="Catálogo disponible" />
        <EditableText
          id="catalogo.titulo"
          as="h2"
          className="titulo-seccion"
          style={{ color: 'var(--dark)' }}
          defaultValue="Productos destacados"
        />
        <div className="linea-accent" />
        <EditableText
          id="catalogo.sub"
          as="p"
          style={{ color: 'var(--text-muted)', fontFamily: 'Arial, sans-serif', fontSize: '0.95rem', lineHeight: 1.7, maxWidth: '560px', marginBottom: '1.5rem' }}
          defaultValue="Precios referenciales. Stock y despacho se confirman al cotizar — ideal para equipar equipos completos de obra."
        />

        <div className="catalogo-filtros">
          {CATEGORIAS_FILTRO.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`filtro-btn${filtro === cat ? ' active' : ''}`}
              onClick={() => setFiltro(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {cargando && <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '2rem' }}>Cargando catálogo...</p>}
        {error && <p style={{ color: '#dc2626', textAlign: 'center', padding: '2rem' }}>{error}</p>}

        {!cargando && !error && productosFiltrados.length === 0 && (
          <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '2rem' }}>
            No hay productos en esta categoría. Agrégalos desde el panel admin.
          </p>
        )}

        <div className="grid-responsive">
          {productosFiltrados.map((p) => (
            <article key={p._id} className="producto-card">
              <div
                className="producto-img"
                style={{ background: COLORES_CATEGORIA[p.categoria] || '#334155' }}
              >
                {ICONOS_CATEGORIA[p.categoria] || '📦'}
              </div>
              <div className="producto-body">
                <p style={{ color: 'var(--primary)', fontFamily: 'Arial, sans-serif', fontSize: '0.68rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.35rem' }}>
                  {p.categoria}
                </p>
                <h3 style={{ fontFamily: 'Georgia, serif', fontSize: '1.05rem', fontWeight: 'normal', color: 'var(--dark)', marginBottom: '0.5rem' }}>
                  {p.titulo}
                </h3>
                <p style={{ fontFamily: 'Arial, sans-serif', fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: 1.5, flex: 1 }}>
                  {p.descripcion}
                </p>
                {p.ubicacion && (
                  <p style={{ fontFamily: 'Arial, sans-serif', fontSize: '0.75rem', color: '#94a3b8', marginTop: '0.5rem' }}>
                    👷 {p.ubicacion}
                  </p>
                )}
                {formatearPrecio(p.metros) && (
                  <p className="producto-precio">Desde {formatearPrecio(p.metros)}</p>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GaleriaProyectos;
