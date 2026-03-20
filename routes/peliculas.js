const express = require('express');
const router = express.Router();

let peliculas = [
  { id: 1, titulo: 'Inception', director: 'Nolan', anio: 2010, genero: 'Ciencia Ficcion' },
  { id: 2, titulo: 'Interstellar', director: 'Nolan', anio: 2014, genero: 'Ciencia Ficcion' },
  { id: 3, titulo: 'Parasite', director: 'Bong', anio: 2019, genero: 'Drama' },
];

// GET /peliculas — lista todas, filtra por ?genero=
router.get('/', (req, res) => {
  const { genero } = req.query;
  const data = genero
    ? peliculas.filter(p => p.genero.toLowerCase() === genero.toLowerCase())
    : peliculas;
  res.json({ success: true, total: data.length, data });
});

// GET /peliculas/:id — obtener por id
router.get('/:id', (req, res) => {
  const pelicula = peliculas.find(p => p.id === parseInt(req.params.id));
  if (!pelicula) return res.status(404).json({ success: false, message: 'Película no encontrada' });
  res.json({ success: true, data: pelicula });
});

// POST /peliculas — crear nueva película
router.post('/', (req, res) => {
  const { titulo, director, anio, genero } = req.body;
  if (!titulo || !director || !anio) {
    return res.status(400).json({ success: false, message: 'titulo, director y anio son obligatorios' });
  }
  const nueva = {
    id: peliculas.length + 1,
    titulo,
    director,
    anio,
    genero: genero || 'Sin género',
  };
  peliculas.push(nueva);
  res.status(201).json({ success: true, message: 'Película creada correctamente', data: nueva });
});

// PUT /peliculas/:id — actualizar película
router.put('/:id', (req, res) => {
  const index = peliculas.findIndex(p => p.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ success: false, message: 'Película no encontrada' });
  peliculas[index] = { ...peliculas[index], ...req.body };
  res.json({ success: true, message: 'Película actualizada correctamente', data: peliculas[index] });
});

// DELETE /peliculas/:id — eliminar película
router.delete('/:id', (req, res) => {
  const index = peliculas.findIndex(p => p.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ success: false, message: 'Película no encontrada' });
  const eliminada = peliculas.splice(index, 1);
  res.json({ success: true, message: 'Película eliminada correctamente', data: eliminada[0] });
});

module.exports = router;