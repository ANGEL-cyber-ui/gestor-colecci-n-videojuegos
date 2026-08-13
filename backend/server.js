const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const authRoutes = require('./routes/authRoutes');
const videojuegosRoutes = require('./routes/videojuegosRoutes');

dotenv.config();

const app = express();
app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/videojuegos', videojuegosRoutes);

app.get('/', (req, res) => {
  res.json({ mensaje: 'API de Gestor de Colección de Videojuegos funcionando.' });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Servidor backend escuchando en puerto ${PORT}`);
});
