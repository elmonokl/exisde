/**
 * Texto editable en modo edición (contentEditable).
 * Cada bloque usa un id único para persistir en ContentEditContext.
 */
import { useRef, useEffect } from 'react';
import { useContentEdit } from '../context/ContentEditContext';

const EditableText = ({ id, as: Tag = 'span', style, defaultValue, className, onClick }) => {
  const { modoEdicion, obtenerTexto, actualizarTexto } = useContentEdit();
  const ref = useRef(null);
  const texto = obtenerTexto(id, defaultValue);

  useEffect(() => {
    if (ref.current && ref.current.innerText !== texto) {
      ref.current.innerText = texto;
    }
  }, [texto, modoEdicion]);

  return (
    <Tag
      ref={ref}
      className={className}
      contentEditable={modoEdicion}
      suppressContentEditableWarning
      onClick={onClick}
      style={{
        ...style,
        ...(modoEdicion
          ? {
              outline: '2px dashed rgba(61, 122, 92, 0.9)',
              outlineOffset: '3px',
              cursor: 'text',
              borderRadius: '2px',
            }
          : {}),
      }}
      onInput={(e) => actualizarTexto(id, e.currentTarget.innerText)}
    />
  );
};

export default EditableText;
