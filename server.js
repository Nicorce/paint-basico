const express = require('express');
const app = express();
const PORT = 3000;

// Servir archivos estáticos (por ejemplo, tu app web de dibujo)
app.use(express.static('public'));

// Ruta de ejemplo
app.get('/api', (req, res) => {
  res.json({ message: 'Servidor funcionando correctamente 🚀' });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor iniciado en http://localhost:${PORT}`);
});