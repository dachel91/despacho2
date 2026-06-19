// Datos de prueba para demostración

export const mockFacturas = [
  {
    id: 1,
    numero: 'F-2024-001',
    orden_numero: 'ORD-8821',
    estado: 'En Almacen',
    fecha_compra: '2024-05-24',
    fecha_recogida: '2024-05-25',
    cantidad_articulos: 4,
    created_at: '2024-05-24T09:30:00',
    cliente_nombre: 'Juan Pérez',
    cliente_ruc: '12345678901',
    comercial_nombre: 'Carlos Ruiz'
  },
  {
    id: 2,
    numero: 'F-2024-002',
    orden_numero: 'ORD-8822',
    estado: 'Cobrado',
    fecha_compra: '2024-05-23',
    fecha_recogida: '2024-05-26',
    cantidad_articulos: 2,
    created_at: '2024-05-23T14:20:00',
    cliente_nombre: 'María García',
    cliente_ruc: '12345678902',
    comercial_nombre: 'Carlos Ruiz'
  },
  {
    id: 3,
    numero: 'F-2024-003',
    orden_numero: 'ORD-8823',
    estado: 'Listo',
    fecha_compra: '2024-05-22',
    fecha_recogida: '2024-05-27',
    cantidad_articulos: 12,
    created_at: '2024-05-22T11:45:00',
    cliente_nombre: 'Tech Solutions SL',
    cliente_ruc: '12345678903',
    comercial_nombre: 'Ana Belén'
  },
  {
    id: 4,
    numero: 'F-2024-004',
    orden_numero: 'ORD-8824',
    estado: 'Pagado',
    fecha_compra: '2024-05-21',
    fecha_recogida: '2024-05-28',
    cantidad_articulos: 1,
    created_at: '2024-05-21T16:00:00',
    cliente_nombre: 'Roberto Sánchez',
    cliente_ruc: '12345678904',
    comercial_nombre: 'Ana Belén'
  },
  {
    id: 5,
    numero: 'F-2024-005',
    orden_numero: 'ORD-8825',
    estado: 'En Almacen',
    fecha_compra: '2024-05-24',
    fecha_recogida: '2024-05-25',
    cantidad_articulos: 5,
    created_at: '2024-05-24T08:15:00',
    cliente_nombre: 'Distribuidora Norte S.A.',
    cliente_ruc: '12345678905',
    comercial_nombre: 'Marcos Lima'
  },
  {
    id: 6,
    numero: 'F-2024-006',
    orden_numero: 'ORD-8826',
    estado: 'Revisada',
    fecha_compra: '2024-05-24',
    fecha_recogida: '2024-05-26',
    cantidad_articulos: 3,
    created_at: '2024-05-24T10:30:00',
    cliente_nombre: 'Elena Rodríguez',
    cliente_ruc: '12345678906',
    comercial_nombre: 'Ana Belén'
  },
  {
    id: 7,
    numero: 'F-2024-007',
    orden_numero: 'ORD-8827',
    estado: 'Listo',
    fecha_compra: '2024-05-23',
    fecha_recogida: '2024-05-26',
    cantidad_articulos: 8,
    created_at: '2024-05-23T09:00:00',
    cliente_nombre: 'Construcciones ABC',
    cliente_ruc: '12345678907',
    comercial_nombre: 'Carlos Ruiz'
  },
  {
    id: 8,
    numero: 'F-2024-008',
    orden_numero: 'ORD-9012',
    estado: 'Entregada',
    fecha_compra: '2024-05-24',
    fecha_recogida: '2024-05-24',
    cantidad_articulos: 6,
    created_at: '2024-05-24T07:00:00',
    cliente_nombre: 'Distribuidora Norte S.A.',
    cliente_ruc: '12345678905',
    comercial_nombre: 'Marcos Lima'
  },
  {
    id: 9,
    numero: 'F-2024-009',
    orden_numero: 'ORD-9015',
    estado: 'Cancelada',
    fecha_compra: '2024-05-24',
    fecha_recogida: null,
    cantidad_articulos: 4,
    created_at: '2024-05-24T12:00:00',
    cliente_nombre: 'Supermercados Global',
    cliente_ruc: '12345678908',
    comercial_nombre: 'Carlos Ruiz'
  }
]

export const mockFacturaDetalle = {
  id: 1,
  numero: 'F-2024-001',
  orden_numero: 'ORD-8821',
  estado: 'En Almacen',
  fecha_compra: '2024-05-24',
  fecha_recogida: '2024-05-25',
  cantidad_articulos: 4,
  observaciones: 'Cliente preferente - entrega prioritaria',
  cliente_nombre: 'Juan Pérez',
  cliente_ruc: '12345678901',
  cliente_direccion: 'Av. Principal 123',
  cliente_telefono: '555-1234',
  comercial_nombre: 'Carlos Ruiz',
  detalles: [
    {
      id: 1,
      producto_id: 1,
      sku: 'LP-14-001',
      producto_nombre: 'Laptop Pro 14"',
      ubicacion: 'Pasillo B-12',
      cantidad_original: 1,
      cantidad_despachada: 0,
      precio_unitario: 1299.99
    },
    {
      id: 2,
      producto_id: 2,
      sku: 'MS-ER-02',
      producto_nombre: 'Mouse Inalámbrico Ergo',
      ubicacion: 'Pasillo A-04',
      cantidad_original: 2,
      cantidad_despachada: 0,
      precio_unitario: 49.99
    },
    {
      id: 3,
      producto_id: 3,
      sku: 'KB-RGB-05',
      producto_nombre: 'Teclado Mecánico RGB',
      ubicacion: 'Pasillo A-06',
      cantidad_original: 1,
      cantidad_despachada: 0,
      precio_unitario: 89.99
    }
  ]
}

export const mockReporteOperativo = {
  resumen: {
    listas: 12,
    despachadas: 28
  },
  listas: [
    {
      id: 1,
      numero: 'F-2024-008',
      orden_numero: 'ORD-9012',
      created_at: '2024-05-24T09:45:00',
      cliente_nombre: 'Distribuidora Norte S.A.',
      comercial_nombre: 'Marcos Lima'
    },
    {
      id: 2,
      numero: 'F-2024-009',
      orden_numero: 'ORD-9015',
      created_at: '2024-05-24T10:12:00',
      cliente_nombre: 'Elena Rodríguez',
      comercial_nombre: 'Ana Belén'
    },
    {
      id: 3,
      numero: 'F-2024-012',
      orden_numero: 'ORD-9022',
      created_at: '2024-05-24T11:30:00',
      cliente_nombre: 'Construcciones ABC',
      comercial_nombre: 'Carlos Ruiz'
    },
    {
      id: 4,
      numero: 'F-2024-015',
      orden_numero: 'ORD-9030',
      created_at: '2024-05-24T14:20:00',
      cliente_nombre: 'Tech Solutions SL',
      comercial_nombre: 'Ana Belén'
    }
  ],
  despachadas: [
    {
      id: 1,
      numero: 'F-2024-001',
      orden_numero: 'ORD-8821',
      fecha_despacho: '2024-05-24T08:30:00',
      cliente_nombre: 'Juan Pérez',
      comercial_nombre: 'Carlos Ruiz'
    },
    {
      id: 2,
      numero: 'F-2024-003',
      orden_numero: 'ORD-8823',
      fecha_despacho: '2024-05-24T09:15:00',
      cliente_nombre: 'María García',
      comercial_nombre: 'Carlos Ruiz'
    },
    {
      id: 3,
      numero: 'F-2024-007',
      orden_numero: 'ORD-8827',
      fecha_despacho: '2024-05-24T10:45:00',
      cliente_nombre: 'Construcciones ABC',
      comercial_nombre: 'Carlos Ruiz'
    }
  ]
}

export const mockReporteCancelaciones = {
  total: 8,
  cancelaciones: [
    {
      id: 1,
      numero: 'F-2024-002',
      orden_numero: 'ORD-8990',
      fecha_cancelacion: '2024-05-24T08:20:00',
      cliente_nombre: 'Supermercados Global',
      motivo: 'Error en el método de pago seleccionado por el cliente. Se procederá con una nueva factura.'
    },
    {
      id: 2,
      numero: 'F-2024-005',
      orden_numero: 'ORD-9005',
      fecha_cancelacion: '2024-05-24T10:45:00',
      cliente_nombre: 'Juan Pérez S.L.',
      motivo: 'Falta de stock crítico detectada al momento de la revisión física en almacén.'
    },
    {
      id: 3,
      numero: 'F-2024-015',
      orden_numero: 'ORD-9034',
      fecha_cancelacion: '2024-05-24T14:15:00',
      cliente_nombre: 'María García',
      motivo: 'Duplicidad detectada en el sistema de facturación local.'
    },
    {
      id: 4,
      numero: 'F-2024-018',
      orden_numero: 'ORD-9045',
      fecha_cancelacion: '2024-05-24T16:30:00',
      cliente_nombre: 'Importadora del Norte',
      motivo: 'Cliente solicita cancelación voluntaria por cambio de proveedor.'
    }
  ]
}

export const mockEstados = [
  { id: 1, nombre: 'En Almacen', descripcion: 'Factura en almacén', color: 'muted', orden: 1 },
  { id: 2, nombre: 'Cobrado', descripcion: 'Factura cobrada', color: 'primary', orden: 2 },
  { id: 3, nombre: 'Pagado', descripcion: 'Factura pagada', color: 'tertiary', orden: 3 },
  { id: 4, nombre: 'Listo', descripcion: 'Listo para despacho', color: 'accent', orden: 4 },
  { id: 5, nombre: 'Revisada', descripcion: 'Factura revisada', color: 'secondary', orden: 5 },
  { id: 6, nombre: 'Entregada', descripcion: 'Factura entregada', color: 'success', orden: 6 },
  { id: 7, nombre: 'Cancelada', descripcion: 'Factura cancelada', color: 'destructive', orden: 7 }
]
