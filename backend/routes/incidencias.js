import { Router } from 'express';
import {
  createIncidencia,
  getIncidencias
} from '../controllers/incidenciasController.js';

const router = Router();

router.post('/', createIncidencia);
router.get('/', getIncidencias);

export default router;
