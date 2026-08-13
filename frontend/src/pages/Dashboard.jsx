import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import api from '../services/api.js';
import ListaDeJuegos from '../components/ListaDeJuegos.jsx';
import FormularioJuego from '../components/FormularioJuego.jsx';

function Dashboard() {
  const { token, usuario, logout } = useAuth();
  const [videojuegos, setVideojuegos] = useState([]);
  const [modoEdicion, setModoEdicion] = useState(null);
  const [errorGlobal, setErrorGlobal] = useState('');

  const cargarVideojuegos = async () => {
    try {
      const data = await api.obtenerVideojuegos(token);
      setVideojuegos(data);
    } catch (error) {
      setErrorGlobal(error.message);
    }
  };

  useEffect(() => {
    cargarVideojuegos();
  }, []);

  const agregarJuego = async (_id, juego) => {
    try {
      const nuevo = await api.crearVideojuego(juego, token);
      setVideojuegos((prev) => [...prev, nuevo]);
      setErrorGlobal('');
    } catch (error) {
      setErrorGlobal(error.message);
    }
  };

  const editarJuego = async (id, juego) => {
    try {
      const actualizado = await api.actualizarVideojuego(id, juego, token);
      setVideojuegos((prev) => prev.map((item) => (item.id === id ? actualizado : item)));
      setModoEdicion(null);
      setErrorGlobal('');
    } catch (error) {
      setErrorGlobal(error.message);
    }
  };

  const eliminarJuego = async (id) => {
    try {
      await api.borrarVideojuego(id, token);
      setVideojuegos((prev) => prev.filter((item) => item.id !== id));
      setErrorGlobal('');
    } catch (error) {
      setErrorGlobal(error.message);
    }
  };

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <div>
          <h1>Mi Colección de Videojuegos</h1>
          <p>Bienvenido, <strong>{usuario?.nombre}</strong></p>
        </div>
        <button className="button button-secondary" onClick={logout}>Cerrar sesión</button>
      </header>
      <main>
        <div className="dashboard-grid">
          <section className="panel">
            <h2>{modoEdicion ? 'Editar Juego' : 'Agregar Juego'}</h2>
            <FormularioJuego
              modoEdicion={modoEdicion}
              onGuardar={modoEdicion ? editarJuego : agregarJuego}
              onCancelar={() => setModoEdicion(null)}
            />
            {errorGlobal && <p className="error-message">{errorGlobal}</p>}
          </section>
          <section className="panel">
            <h2>Lista de Juegos</h2>
            <ListaDeJuegos
              videojuegos={videojuegos}
              onEditar={(juego) => setModoEdicion(juego)}
              onEliminar={eliminarJuego}
            />
          </section>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
