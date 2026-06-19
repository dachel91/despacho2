import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

import facturasRoutes from './routes/facturas.js';
import reportesRoutes from './routes/reportes.js';
import incidenciasRoutes from './routes/incidencias.js';
import { getConnection } from './config/database.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Rutas
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Servidor de despacho funcionando' });
});

app.get('/api/estados', async (req, res) => {
  try {
    const pool = await getConnection();
    const result = await pool.request()
      .query('SELECT * FROM Estados ORDER BY orden');
    res.json(result.recordset);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.use('/api/facturas', facturasRoutes);
app.use('/api/reportes', reportesRoutes);
app.use('/api/incidencias', incidenciasRoutes);

// Manejo de errores
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Error interno del servidor' });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor de despacho ejecutándose en http://localhost:${PORT}`);
  console.log('Presiona Ctrl+C para detener');
});
