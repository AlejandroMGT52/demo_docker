const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('<h1>Hola desde Docker — Demo</h1><p>Servidor Express en contenedor</p>');
});

app.get('/api', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

app.listen(port, () => console.log(`App escuchando en puerto ${port}`));
