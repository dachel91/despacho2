import { getConnection, sql } from '../config/database.js';

export const getFacturas = async (req, res) => {
  const { estado, buscar } = req.query;

  try {
    const pool = await getConnection();
    let query = `
      SELECT
        f.id,
        f.numero,
        f.orden_numero,
        f.estado,
        f.fecha_compra,
        f.fecha_recogida,
        f.cantidad_articulos,
        f.created_at,
        c.nombre as cliente_nombre,
        c.ruc as cliente_ruc,
        com.nombre as comercial_nombre,
        com.codigo as comercial_codigo
      FROM Facturas f
      INNER JOIN Clientes c ON f.cliente_id = c.id
      LEFT JOIN Comerciales com ON f.comercial_id = com.id
      WHERE 1=1
    `;

    const request = pool.request();

    if (estado && estado !== 'Todos') {
      query += ` AND f.estado = @estado`;
      request.input('estado', sql.NVarChar, estado);
    }

    if (buscar) {
      query += ` AND (f.numero LIKE @buscar OR f.orden_numero LIKE @buscar OR c.nombre LIKE @buscar)`;
      request.input('buscar', sql.NVarChar, `%${buscar}%`);
    }

    query += ` ORDER BY f.created_at DESC`;

    const result = await request.query(query);
    res.json(result.recordset);
  } catch (error) {
    console.error('Error obteniendo facturas:', error);
    res.status(500).json({ error: 'Error al obtener facturas', details: error.message });
  }
};

export const getFacturaById = async (req, res) => {
  const { id } = req.params;

  try {
    const pool = await getConnection();

    const facturaResult = await pool.request()
      .input('id', sql.Int, id)
      .query(`
        SELECT
          f.id,
          f.numero,
          f.orden_numero,
          f.estado,
          f.fecha_compra,
          f.fecha_recogida,
          f.cantidad_articulos,
          f.observaciones,
          c.nombre as cliente_nombre,
          c.ruc as cliente_ruc,
          c.direccion as cliente_direccion,
          c.telefono as cliente_telefono,
          com.nombre as comercial_nombre
        FROM Facturas f
        INNER JOIN Clientes c ON f.cliente_id = c.id
        LEFT JOIN Comerciales com ON f.comercial_id = com.id
        WHERE f.id = @id
      `);

    if (facturaResult.recordset.length === 0) {
      return res.status(404).json({ error: 'Factura no encontrada' });
    }

    const detalleResult = await pool.request()
      .input('id', sql.Int, id)
      .query(`
        SELECT
          df.id,
          df.cantidad_original,
          df.cantidad_despachada,
          df.precio_unitario,
          p.id as producto_id,
          p.sku,
          p.nombre as producto_nombre,
          p.ubicacion
        FROM DetalleFactura df
        INNER JOIN Productos p ON df.producto_id = p.id
        WHERE df.factura_id = @id
      `);

    const factura = facturaResult.recordset[0];
    factura.detalles = detalleResult.recordset;

    res.json(factura);
  } catch (error) {
    console.error('Error obteniendo factura:', error);
    res.status(500).json({ error: 'Error al obtener factura', details: error.message });
  }
};

export const updateFacturaEstado = async (req, res) => {
  const { id } = req.params;
  const { estado } = req.body;

  try {
    const pool = await getConnection();

    await pool.request()
      .input('id', sql.Int, id)
      .input('estado', sql.NVarChar, estado)
      .query(`
        UPDATE Facturas
        SET estado = @estado, updated_at = GETDATE()
        WHERE id = @id
      `);

    res.json({ success: true, message: 'Estado actualizado correctamente' });
  } catch (error) {
    console.error('Error actualizando estado:', error);
    res.status(500).json({ error: 'Error al actualizar estado', details: error.message });
  }
};

export const completarDespacho = async (req, res) => {
  const { id } = req.params;
  const { observaciones } = req.body;

  try {
    const pool = await getConnection();
    const transaction = pool.transaction();

    await transaction.begin();

    // Insertar en historial de despachos
    await transaction.request()
      .input('factura_id', sql.Int, id)
      .input('observaciones', sql.NVarChar, observaciones || null)
      .query(`
        INSERT INTO Despachos (factura_id, usuario, completo, observaciones)
        VALUES (@factura_id, 'sistema', 1, @observaciones)
      `);

    // Actualizar estado de factura
    await transaction.request()
      .input('id', sql.Int, id)
      .query(`
        UPDATE Facturas
        SET estado = 'Entregada', updated_at = GETDATE()
        WHERE id = @id
      `);

    // Actualizar cantidades despachadas
    await transaction.request()
      .input('factura_id', sql.Int, id)
      .query(`
        UPDATE DetalleFactura
        SET cantidad_despachada = cantidad_original
        WHERE factura_id = @factura_id
      `);

    await transaction.commit();
    res.json({ success: true, message: 'Despacho completado correctamente' });
  } catch (error) {
    console.error('Error completando despacho:', error);
    res.status(500).json({ error: 'Error al completar despacho', details: error.message });
  }
};
