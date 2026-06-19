import { getConnection, sql } from '../config/database.js';

export const createIncidencia = async (req, res) => {
  const {
    factura_id,
    producto_id,
    cantidad_original,
    cantidad_a_despachar,
    motivo,
    justificacion,
    fecha_incidencia
  } = req.body;

  if (!factura_id || !justificacion || !fecha_incidencia) {
    return res.status(400).json({ error: 'Faltan campos requeridos' });
  }

  try {
    const pool = await getConnection();

    const result = await pool.request()
      .input('factura_id', sql.Int, factura_id)
      .input('producto_id', sql.Int, producto_id || null)
      .input('cantidad_original', sql.Int, cantidad_original || null)
      .input('cantidad_a_despachar', sql.Int, cantidad_a_despachar || null)
      .input('motivo', sql.NVarChar, motivo || null)
      .input('justificacion', sql.NVarChar, justificacion)
      .input('fecha_incidencia', sql.Date, fecha_incidencia)
      .query(`
        INSERT INTO Incidencias (
          factura_id,
          producto_id,
          cantidad_original,
          cantidad_a_despachar,
          motivo,
          justificacion,
          fecha_incidencia
        )
        OUTPUT INSERTED.id
        VALUES (
          @factura_id,
          @producto_id,
          @cantidad_original,
          @cantidad_a_despachar,
          @motivo,
          @justificacion,
          @fecha_incidencia
        )
      `);

    res.status(201).json({
      success: true,
      id: result.recordset[0].id,
      message: 'Incidencia registrada correctamente'
    });
  } catch (error) {
    console.error('Error creando incidencia:', error);
    res.status(500).json({ error: 'Error al registrar incidencia', details: error.message });
  }
};

export const getIncidencias = async (req, res) => {
  const { factura_id, fecha } = req.query;

  try {
    const pool = await getConnection();
    let query = `
      SELECT
        i.id,
        i.factura_id,
        i.motivo,
        i.justificacion,
        i.fecha_incidencia,
        i.fecha_registro,
        f.numero as factura_numero,
        f.orden_numero,
        p.sku,
        p.nombre as producto_nombre,
        c.nombre as cliente_nombre
      FROM Incidencias i
      INNER JOIN Facturas f ON i.factura_id = f.id
      INNER JOIN Clientes c ON f.cliente_id = c.id
      LEFT JOIN Productos p ON i.producto_id = p.id
      WHERE 1=1
    `;

    const request = pool.request();

    if (factura_id) {
      query += ` AND i.factura_id = @factura_id`;
      request.input('factura_id', sql.Int, factura_id);
    }

    if (fecha) {
      query += ` AND CAST(i.fecha_incidencia AS DATE) = @fecha`;
      request.input('fecha', sql.Date, fecha);
    }

    query += ` ORDER BY i.fecha_registro DESC`;

    const result = await request.query(query);
    res.json(result.recordset);
  } catch (error) {
    console.error('Error obteniendo incidencias:', error);
    res.status(500).json({ error: 'Error al obtener incidencias', details: error.message });
  }
};
