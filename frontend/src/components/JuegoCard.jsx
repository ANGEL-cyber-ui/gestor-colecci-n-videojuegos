function JuegoCard({ juego, onEditar, onEliminar }) {
  return (
    <article className="juego-card">
      <div>
        <h3>{juego.titulo}</h3>
        <p><strong>Género:</strong> {juego.genero || '—'}</p>
        <p><strong>Plataforma:</strong> {juego.plataforma || '—'}</p>
        <p><strong>Precio:</strong> {juego.precio != null ? `$${Number(juego.precio).toFixed(2)}` : '—'}</p>
      </div>
      <div className="card-actions">
        <button className="button button-small" onClick={onEditar}>Editar</button>
        <button className="button button-small button-danger" onClick={onEliminar}>Eliminar</button>
      </div>
    </article>
  );
}

export default JuegoCard;
