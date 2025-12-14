import express from 'express';
import Superhero from '../models/superheroe.js';

const router = express.Router();

// Listar superhéroes
router.get('/', async (req, res) => {
  const superheroes = await Superhero.find();
  res.render('superheroes/list', { superheroes });
});

// Formulario para crear
router.get('/create', (req, res) => res.render('superheroes/create'));

// Crear superhéroe
router.post('/create', async (req, res) => {
  await Superhero.create(req.body);
  res.redirect('/superheroes');
});

// Formulario editar
router.get('/edit/:id', async (req, res) => {
  const hero = await Superhero.findById(req.params.id);
  res.render('superheroes/edit', { hero });
});

// Editar superhéroe
router.post('/edit/:id', async (req, res) => {
  await Superhero.findByIdAndUpdate(req.params.id, req.body);
  res.redirect('/superheroes');
});

// Eliminar superhéroe
router.post('/delete/:id', async (req, res) => {
  await Superhero.findByIdAndDelete(req.params.id);
  res.redirect('/superheroes');
});

export default router;
