import { Router } from 'express';
import {
  getFacturas,
  getFacturaById,
  updateFacturaEstado,
  completarDespacho
} from '../controllers/facturasController.js';

const router = Router();

router.get('/', getFacturas);
router.get('/:id', getFacturaById);
router.put('/:id/estado', updateFacturaEstado);
router.post('/:id/despachar', completarDespacho);

export default router;
