import { Router } from 'express';
import {
  getReporteOperativo,
  getReporteCancelaciones
} from '../controllers/reportesController.js';

const router = Router();

router.get('/operativo', getReporteOperativo);
router.get('/cancelaciones', getReporteCancelaciones);

export default router;
