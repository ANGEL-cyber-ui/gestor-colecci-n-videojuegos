import { useEffect, useState } from 'react';

const VALORES_INICIALES = {
  titulo: '',
  genero: '',
  plataforma: '',
  precio: '',
};

function FormularioJuego({ modoEdicion, onGuardar, onCancelar }) {
  const [datos, setDatos] = useState(VALORES_INICIALES);
  const [errores, setErrores] = useState({});

  useEffect(() => {
    if (modoEdicion) {
      setDatos({
        titulo: modoEdicion.titulo,
        genero: modoEdicion.genero || '',
        plataforma: modoEdicion.plataforma || '',
        precio: modoEdicion.precio != null ? String(modoEdicion.precio) : '',
      });
      setErrores({});
    } else {
      setDatos(VALORES_INICIALES);
      setErrores({});
    }
  }, [modoEdicion]);

  const validar = (fieldValues = datos) => {
    const temp = { ...errores };
    if ('titulo' in fieldValues) {
      temp.titulo = fieldValues.titulo.trim() ? '' : 'El título es obligatorio.';
    }
    setErrores(temp);
    return Object.values(temp).every((x) => x === '');
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setDatos((current) => ({ ...current, [name]: value }));
    validar({ ...datos, [name]: value });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validar()) {
      return;
    }

    onGuardar(modoEdicion?.id, {
      titulo: datos.titulo.trim(),
      genero: datos.genero.trim(),
      plataforma: datos.plataforma.trim(),
      precio: datos.precio ? Number(datos.precio) : null,
    });
  };

  return (
    <form className="juego-form" onSubmit={handleSubmit} noValidate>
      <label>
        Título
        <input
          name="titulo"
          value={datos.titulo}
          onChange={handleChange}
          placeholder="Nombre del juego"
          autoFocus
        />
        {errores.titulo && <span className="field-error">{errores.titulo}</span>}
      </label>
      <label>
        Género
        <input name="genero" value={datos.genero} onChange={handleChange} placeholder="Acción, RPG, etc." />
      </label>
      <label>
        Plataforma
        <input name="plataforma" value={datos.plataforma} onChange={handleChange} placeholder="PC, PlayStation, Switch" />
      </label>
      <label>
        Precio
        <input name="precio" value={datos.precio} onChange={handleChange} placeholder="0.00" />
      </label>
      <div className="form-actions">
        <button className="button" type="submit" disabled={!datos.titulo.trim()}>
          {modoEdicion ? 'Actualizar juego' : 'Agregar juego'}
        </button>
        {modoEdicion && (
          <button className="button button-secondary" type="button" onClick={onCancelar}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}

export default FormularioJuego;
