import JuegoCard from './JuegoCard.jsx';

function ListaDeJuegos({ videojuegos, onEditar, onEliminar }) {
  if (videojuegos.length === 0) {
    return <p className="empty-state">No hay juegos en tu colección aún.</p>;
  }

  return (
    <div className="lista-juegos">
      {videojuegos.map((juego) => (
        <JuegoCard
          key={juego.id}
          juego={juego}
          onEditar={() => onEditar(juego)}
          onEliminar={() => onEliminar(juego.id)}
        />
      ))}
    </div>
  );
}

export default ListaDeJuegos;
