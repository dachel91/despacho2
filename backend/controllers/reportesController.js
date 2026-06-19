import { getConnection, sql } from '../config/database.js';

export const getReporteOperativo = async (req, res) => {
  const { fecha } = req.query;

  if (!fecha) {
    return res.status(400).json({ error: 'Fecha es requerida' });
  }

  try {
    const pool = await getConnection();

    // Contar facturas listas
    const listasResult = await pool.request()
      .input('fecha', sql.Date, fecha)
      .query(`
        SELECT COUNT(*) as total
        FROM Facturas
        WHERE estado = 'Listo' AND CAST(created_at AS DATE) = @fecha
      `);

    // Contar facturas despachadas (entregadas)
    const despachadasResult = await pool.request()
      .input('fecha', sql.Date, fecha)
      .query(`
        SELECT COUNT(*) as total
        FROM Despachos
        WHERE CAST(fecha_despacho AS DATE) = @fecha
      `);

    // Lista de facturas listas para despacho
    const listasListResult = await pool.request()
      .input('fecha', sql.Date, fecha)
      .query(`
        SELECT
          f.id,
          f.numero,
          f.orden_numero,
          f.created_at,
          c.nombre as cliente_nombre,
          com.nombre as comercial_nombre
        FROM Facturas f
        INNER JOIN Clientes c ON f.cliente_id = c.id
        LEFT JOIN Comerciales com ON f.comercial_id = com.id
        WHERE f.estado = 'Listo' AND CAST(f.created_at AS DATE) = @fecha
        ORDER BY f.created_at DESC
      `);

    // Lista de facturas despachadas
    const despachadasListResult = await pool.request()
      .input('fecha', sql.Date, fecha)
      .query(`
        SELECT
          d.id,
          d.fecha_despacho,
          f.numero,
          f.orden_numero,
          c.nombre as cliente_nombre,
          com.nombre as comercial_nombre
        FROM Despachos d
        INNER JOIN Facturas f ON d.factura_id = f.id
        INNER JOIN Clientes c ON f.cliente_id = c.id
        LEFT JOIN Comerciales com ON f.comercial_id = com.id
        WHERE CAST(d.fecha_despacho AS DATE) = @fecha
        ORDER BY d.fecha_despacho DESC
      `);

    res.json({
      resumen: {
        listas: listasResult.recordset[0].total,
        despachadas: despachadasResult.recordset[0].total
      },
      listas: listasListResult.recordset,
      despachadas: despachadasListResult.recordset
    });
  } catch (error) {
    console.error('Error obteniendo reporte operativo:', error);
    res.status(500).json({ error: 'Error al obtener reporte', details: error.message });
  }
};

export const getReporteCancelaciones = async (req, res) => {
  const { fecha } = req.query;

  if (!fecha) {
    return res.status(400).json({ error: 'Fecha es requerida' });
  }

  try {
    const pool = await getConnection();

    // Contar cancelaciones
    const countResult = await pool.request()
      .input('fecha', sql.Date, fecha)
      .query(`
        SELECT COUNT(*) as total
        FROM Cancelaciones
        WHERE CAST(fecha_cancelacion AS DATE) = @fecha
      `);

    // Lista de cancelaciones
    const listResult = await pool.request()
      .input('fecha', sql.Date, fecha)
      .query(`
        SELECT
          c.id,
          c.motivo,
          c.fecha_cancelacion,
          f.numero,
          f.orden_numero,
          cli.nombre as cliente_nombre
        FROM Cancelaciones c
        INNER JOIN Facturas f ON c.factura_id = f.id
        INNER JOIN Clientes cli ON f.cliente_id = cli.id
        WHERE CAST(c.fecha_cancelacion AS DATE) = @fecha
        ORDER BY c.fecha_cancelacion DESC
      `);

    res.json({
      total: countResult.recordset[0].total,
      cancelaciones: listResult.recordset
    });
  } catch (error) {
    console.error('Error obteniendo reporte cancelaciones:', error);
    res.status(500).json({ error: 'Error al obtener reporte', details: error.message });
  }
};
