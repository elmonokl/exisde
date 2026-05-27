import { useContentEdit } from '../context/ContentEditContext';

const EditorToolbar = () => {
  const { modoEdicion, mensaje, activarEdicion, guardarCambios, cancelarEdicion } = useContentEdit();

  return (
    <div className="editor-toolbar-wrap">
      {modoEdicion && (
        <p style={{
          margin: 0,
          background: 'rgba(15,23,42,0.95)',
          color: 'var(--green-light)',
          fontFamily: 'Arial, sans-serif',
          fontSize: '0.72rem',
          padding: '0.4rem 0.85rem',
          borderRadius: '6px',
          textAlign: 'center',
        }}>
          Toca cualquier texto resaltado para editarlo
        </p>
      )}

      {!modoEdicion ? (
        <button type="button" className="btn-primary" onClick={activarEdicion} style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.3)' }}>
          ✏️ Editar textos
        </button>
      ) : (
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          <button type="button" className="btn-primary" onClick={guardarCambios}>
            💾 Guardar cambios
          </button>
          <button
            type="button"
            onClick={cancelarEdicion}
            style={{
              background: '#fff',
              color: '#555',
              border: '1px solid #ccc',
              padding: '0.75rem 1.1rem',
              borderRadius: '6px',
              cursor: 'pointer',
              fontFamily: 'Arial, sans-serif',
              fontSize: '0.85rem',
              minHeight: '44px',
            }}
          >
            Cancelar
          </button>
        </div>
      )}

      {mensaje && (
        <p style={{
          margin: 0,
          background: 'var(--green)',
          color: '#fff',
          fontFamily: 'Arial, sans-serif',
          fontSize: '0.78rem',
          padding: '0.45rem 1rem',
          borderRadius: '6px',
        }}>
          {mensaje}
        </p>
      )}
    </div>
  );
};

export default EditorToolbar;
