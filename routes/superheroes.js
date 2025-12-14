import express from 'express';
import {
  listarSuperheroes,
  mostrarFormularioCrear,
  crearSuperheroe
} from '../controllers/superheroesController.js';

const router = express.Router();

router.get('/', listarSuperheroes);
router.get('/crear', mostrarFormularioCrear);
router.post('/crear', crearSuperheroe);

export default router;
