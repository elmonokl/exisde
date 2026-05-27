/**
 * Edición de textos en la landing sin backend.
 * Los cambios se guardan en localStorage del navegador (clave tech_obra_contenido_sitio).
 */
import { createContext, useContext, useState, useCallback } from 'react';

const STORAGE_KEY = 'tech_obra_contenido_sitio';

const cargarGuardado = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
};

const ContentEditContext = createContext(null);

export const ContentEditProvider = ({ children }) => {
  const [guardado, setGuardado] = useState(cargarGuardado);
  const [modoEdicion, setModoEdicion] = useState(false);
  const [borrador, setBorrador] = useState(null);
  const [mensaje, setMensaje] = useState('');

  const obtenerTexto = useCallback(
    (id, defaultValue) => {
      const fuente = modoEdicion && borrador ? borrador : guardado;
      if (fuente[id] !== undefined && fuente[id] !== '') return fuente[id];
      return defaultValue;
    },
    [modoEdicion, borrador, guardado]
  );

  const actualizarTexto = useCallback(
    (id, valor) => {
      if (!modoEdicion) return;
      setBorrador((prev) => ({ ...prev, [id]: valor }));
    },
    [modoEdicion]
  );

  const activarEdicion = () => {
    setBorrador({ ...guardado });
    setMensaje('');
    setModoEdicion(true);
  };

  const guardarCambios = () => {
    const nuevo = { ...(borrador ?? guardado) };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nuevo));
    setGuardado(nuevo);
    setBorrador(null);
    setModoEdicion(false);
    setMensaje('Cambios guardados correctamente');
    setTimeout(() => setMensaje(''), 3000);
  };

  const cancelarEdicion = () => {
    setBorrador(null);
    setModoEdicion(false);
    setMensaje('');
  };

  return (
    <ContentEditContext.Provider
      value={{
        modoEdicion,
        mensaje,
        obtenerTexto,
        actualizarTexto,
        activarEdicion,
        guardarCambios,
        cancelarEdicion,
      }}
    >
      {children}
    </ContentEditContext.Provider>
  );
};

export const useContentEdit = () => {
  const ctx = useContext(ContentEditContext);
  if (!ctx) throw new Error('useContentEdit debe usarse dentro de ContentEditProvider');
  return ctx;
};
