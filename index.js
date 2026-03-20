const express = require('express');
const app = express();

app.use(express.json());

app.use('/peliculas', require('./routes/peliculas'));

app.listen(3000, () => console.log('API corriendo en http://localhost:3000'));