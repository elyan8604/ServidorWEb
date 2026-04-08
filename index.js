const express = require('express');
const app = express();

const PORT = 3000;

// Ruta principal
app.get('/', (req, res) => {
  res.send('Hola mundo 🚀');
});

// Segunda ruta
app.get('/saludo', (req, res) => {
  res.send('Hola desde otra ruta 👋');
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});