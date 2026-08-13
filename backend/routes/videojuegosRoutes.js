const express = require('express');
const verificarToken = require('../middleware/verificarToken');
const {
  obtenerVideojuegos,
  crearVideojuego,
  actualizarVideojuego,
  borrarVideojuego,
} = require('../controllers/videojuegosController');

const router = express.Router();

router.use(verificarToken);
router.get('/', obtenerVideojuegos);
router.post('/', crearVideojuego);
router.put('/:id', actualizarVideojuego);
router.delete('/:id', borrarVideojuego);

module.exports = router;
