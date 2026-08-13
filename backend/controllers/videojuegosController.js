const pool = require('../config/db');

const obtenerVideojuegos = async (req, res) => {
  try {
    const [videojuegos] = await pool.execute(
      'SELECT id, titulo, genero, plataforma, precio FROM videojuegos WHERE usuario_id = ?',
      [req.usuarioId]
    );
    return res.json(videojuegos);
  } catch (error) {
    console.error('Error al obtener videojuegos:', error);
    return res.status(500).json({ mensaje: 'Error del servidor al obtener los videojuegos.' });
  }
};

const crearVideojuego = async (req, res) => {
  const { titulo, genero, plataforma, precio } = req.body;
  if (!titulo) {
    return res.status(400).json({ mensaje: 'El título es obligatorio.' });
  }

  try {
    const [result] = await pool.execute(
      'INSERT INTO videojuegos (titulo, genero, plataforma, precio, usuario_id) VALUES (?, ?, ?, ?, ?)',
      [titulo, genero || '', plataforma || '', precio || null, req.usuarioId]
    );

    return res.status(201).json({
      id: result.insertId,
      titulo,
      genero: genero || '',
      plataforma: plataforma || '',
      precio: precio || null,
    });
  } catch (error) {
    console.error('Error al crear videojuego:', error);
    return res.status(500).json({ mensaje: 'Error del servidor al crear el videojuego.' });
  }
};

const actualizarVideojuego = async (req, res) => {
  const { id } = req.params;
  const { titulo, genero, plataforma, precio } = req.body;

  if (!titulo) {
    return res.status(400).json({ mensaje: 'El título es obligatorio.' });
  }

  try {
    const [result] = await pool.execute(
      'UPDATE videojuegos SET titulo = ?, genero = ?, plataforma = ?, precio = ? WHERE id = ? AND usuario_id = ?',
      [titulo, genero || '', plataforma || '', precio || null, id, req.usuarioId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ mensaje: 'Videojuego no encontrado o no pertenece al usuario.' });
    }

    return res.json({ id: Number(id), titulo, genero: genero || '', plataforma: plataforma || '', precio: precio || null });
  } catch (error) {
    console.error('Error al actualizar videojuego:', error);
    return res.status(500).json({ mensaje: 'Error del servidor al actualizar el videojuego.' });
  }
};

const borrarVideojuego = async (req, res) => {
  const { id } = req.params;

  try {
    const [result] = await pool.execute(
      'DELETE FROM videojuegos WHERE id = ? AND usuario_id = ?',
      [id, req.usuarioId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ mensaje: 'Videojuego no encontrado o no pertenece al usuario.' });
    }

    return res.json({ mensaje: 'Videojuego eliminado correctamente.' });
  } catch (error) {
    console.error('Error al borrar videojuego:', error);
    return res.status(500).json({ mensaje: 'Error del servidor al borrar el videojuego.' });
  }
};

module.exports = {
  obtenerVideojuegos,
  crearVideojuego,
  actualizarVideojuego,
  borrarVideojuego,
};
