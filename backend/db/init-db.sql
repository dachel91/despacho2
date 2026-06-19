-- Crear base de datos si no existe
IF NOT EXISTS (SELECT * FROM sys.databases WHERE name = 'DespachoDB')
BEGIN
    CREATE DATABASE DespachoDB;
END
GO

USE DespachoDB;
GO

-- Tabla Clientes
IF NOT EXISTS (SELECT * FROM sysobjects WHERE name='Clientes' AND xtype='U')
BEGIN
    CREATE TABLE Clientes (
        id INT IDENTITY(1,1) PRIMARY KEY,
        nombre NVARCHAR(200) NOT NULL,
        ruc NVARCHAR(20),
        direccion NVARCHAR(500),
        telefono NVARCHAR(50),
        created_at DATETIME DEFAULT GETDATE(),
        updated_at DATETIME DEFAULT GETDATE()
    );
END
GO

-- Tabla Comerciales
IF NOT EXISTS (SELECT * FROM sysobjects WHERE name='Comerciales' AND xtype='U')
BEGIN
    CREATE TABLE Comerciales (
        id INT IDENTITY(1,1) PRIMARY KEY,
        nombre NVARCHAR(200) NOT NULL,
        codigo NVARCHAR(50) UNIQUE,
        email NVARCHAR(200),
        telefono NVARCHAR(50),
        activo BIT DEFAULT 1,
        created_at DATETIME DEFAULT GETDATE()
    );
END
GO

-- Tabla Productos
IF NOT EXISTS (SELECT * FROM sysobjects WHERE name='Productos' AND xtype='U')
BEGIN
    CREATE TABLE Productos (
        id INT IDENTITY(1,1) PRIMARY KEY,
        sku NVARCHAR(50) UNIQUE NOT NULL,
        nombre NVARCHAR(200) NOT NULL,
        descripcion NVARCHAR(MAX),
        ubicacion NVARCHAR(100),
        stock_actual INT DEFAULT 0,
        activo BIT DEFAULT 1,
        created_at DATETIME DEFAULT GETDATE()
    );
END
GO

-- Tabla Facturas
IF NOT EXISTS (SELECT * FROM sysobjects WHERE name='Facturas' AND xtype='U')
BEGIN
    CREATE TABLE Facturas (
        id INT IDENTITY(1,1) PRIMARY KEY,
        numero NVARCHAR(50) UNIQUE NOT NULL,
        orden_numero NVARCHAR(50),
        cliente_id INT NOT NULL,
        comercial_id INT,
        estado NVARCHAR(30) DEFAULT 'En Almacen',
        fecha_compra DATE NOT NULL,
        fecha_recogida DATE,
        cantidad_articulos INT DEFAULT 0,
        observaciones NVARCHAR(MAX),
        created_at DATETIME DEFAULT GETDATE(),
        updated_at DATETIME DEFAULT GETDATE(),
        FOREIGN KEY (cliente_id) REFERENCES Clientes(id),
        FOREIGN KEY (comercial_id) REFERENCES Comerciales(id)
    );
END
GO

-- Tabla DetalleFactura
IF NOT EXISTS (SELECT * FROM sysobjects WHERE name='DetalleFactura' AND xtype='U')
BEGIN
    CREATE TABLE DetalleFactura (
        id INT IDENTITY(1,1) PRIMARY KEY,
        factura_id INT NOT NULL,
        producto_id INT NOT NULL,
        cantidad_original INT NOT NULL,
        cantidad_despachada INT DEFAULT 0,
        precio_unitario DECIMAL(10,2) DEFAULT 0,
        FOREIGN KEY (factura_id) REFERENCES Facturas(id),
        FOREIGN KEY (producto_id) REFERENCES Productos(id)
    );
END
GO

-- Tabla Estados del sistema
IF NOT EXISTS (SELECT * FROM sysobjects WHERE name='Estados' AND xtype='U')
BEGIN
    CREATE TABLE Estados (
        id INT IDENTITY(1,1) PRIMARY KEY,
        nombre NVARCHAR(50) UNIQUE NOT NULL,
        descripcion NVARCHAR(200),
        color NVARCHAR(20),
        orden INT DEFAULT 0
    );

    INSERT INTO Estados (nombre, descripcion, color, orden) VALUES
    ('En Almacen', 'Invoice in warehouse', 'muted', 1),
    ('Cobrado', 'Invoice collected', 'primary', 2),
    ('Pagado', 'Invoice paid', 'tertiary', 3),
    ('Listo', 'Ready for dispatch', 'accent', 4),
    ('Revisada', 'Invoice reviewed', 'secondary', 5),
    ('Entregada', 'Invoice delivered', 'success', 6),
    ('Cancelada', 'Invoice cancelled', 'destructive', 7);
END
GO

-- Tabla Cancelaciones
IF NOT EXISTS (SELECT * FROM sysobjects WHERE name='Cancelaciones' AND xtype='U')
BEGIN
    CREATE TABLE Cancelaciones (
        id INT IDENTITY(1,1) PRIMARY KEY,
        factura_id INT NOT NULL,
        motivo NVARCHAR(MAX) NOT NULL,
        fecha_cancelacion DATETIME DEFAULT GETDATE(),
        usuario NVARCHAR(100),
        FOREIGN KEY (factura_id) REFERENCES Facturas(id)
    );
END
GO

-- Tabla Incidencias
IF NOT EXISTS (SELECT * FROM sysobjects WHERE name='Incidencias' AND xtype='U')
BEGIN
    CREATE TABLE Incidencias (
        id INT IDENTITY(1,1) PRIMARY KEY,
        factura_id INT NOT NULL,
        producto_id INT,
        cantidad_original INT,
        cantidad_a_despachar INT,
        motivo NVARCHAR(100),
        justificacion NVARCHAR(MAX),
        fecha_incidencia DATE NOT NULL,
        fecha_registro DATETIME DEFAULT GETDATE(),
        FOREIGN KEY (factura_id) REFERENCES Facturas(id),
        FOREIGN KEY (producto_id) REFERENCES Productos(id)
    );
END
GO

-- Tabla Despachos (historial)
IF NOT EXISTS (SELECT * FROM sysobjects WHERE name='Despachos' AND xtype='U')
BEGIN
    CREATE TABLE Despachos (
        id INT IDENTITY(1,1) PRIMARY KEY,
        factura_id INT NOT NULL,
        fecha_despacho DATETIME DEFAULT GETDATE(),
        usuario NVARCHAR(100),
        completo BIT DEFAULT 1,
        observaciones NVARCHAR(MAX),
        FOREIGN KEY (factura_id) REFERENCES Facturas(id)
    );
END
GO

-- Insertar datos de ejemplo
-- Clientes
IF NOT EXISTS (SELECT 1 FROM Clientes)
BEGIN
    INSERT INTO Clientes (nombre, ruc, direccion, telefono) VALUES
    ('Juan Perez', '12345678901', 'Av. Principal 123', '555-1234'),
    ('Maria Garcia', '12345678902', 'Calle Secundaria 456', '555-5678'),
    ('Tech Solutions SL', '12345678903', 'Industrial Park 789', '555-9012'),
    ('Roberto Sanchez', '12345678904', 'Centro Comercial 321', '555-3456'),
    ('Distribuidora Norte S.A.', '12345678905', 'Zona Industrial 555', '555-7890'),
    ('Elena Rodriguez', '12345678906', 'Plaza Mayor 111', '555-2222'),
    ('Construcciones ABC', '12345678907', 'Poligono 222', '555-3333'),
    ('Supermercados Global', '12345678908', 'Av. Comercial 999', '555-4444');
END
GO

-- Comerciales
IF NOT EXISTS (SELECT 1 FROM Comerciales)
BEGIN
    INSERT INTO Comerciales (nombre, codigo, email, telefono) VALUES
    ('Carlos Ruiz', 'COM-001', 'carlos.ruiz@empresa.com', '555-1111'),
    ('Ana Belen', 'COM-002', 'ana.belen@empresa.com', '555-2222'),
    ('Marcos Lima', 'COM-003', 'marcos.lima@empresa.com', '555-3333');
END
GO

-- Productos
IF NOT EXISTS (SELECT 1 FROM Productos)
BEGIN
    INSERT INTO Productos (sku, nombre, descripcion, ubicacion, stock_actual) VALUES
    ('LP-14-001', 'Laptop Pro 14"', 'Laptop profesional 14 pulgadas', 'Pasillo B-12', 50),
    ('MS-ER-02', 'Mouse Inalambrico Ergo', 'Mouse ergonomico inalambrico', 'Pasillo A-04', 200),
    ('KB-RGB-05', 'Teclado Mecanico RGB', 'Teclado mecanico con iluminacion RGB', 'Pasillo A-06', 100),
    ('MN-24-FH', 'Monitor 24" Full HD', 'Monitor LED 24 pulgadas', 'Pasillo C-02', 30),
    ('HD-SS-01', 'Headset Stereo', 'Auriculares stereo profesionales', 'Pasillo A-08', 150),
    ('WB-CAM-01', 'Webcam HD 1080p', 'Camara web HD 1080p', 'Pasillo A-10', 80),
    ('USB-HUB-05', 'USB Hub 5 puertos', 'Hub USB 3.0 de 5 puertos', 'Pasillo A-02', 120),
    ('CAB-HDMI-02', 'Cable HDMI 2m', 'Cable HDMI de 2 metros', 'Pasillo D-01', 500);
END
GO

-- Facturas de ejemplo
IF NOT EXISTS (SELECT 1 FROM Facturas)
BEGIN
    INSERT INTO Facturas (numero, orden_numero, cliente_id, comercial_id, estado, fecha_compra, fecha_recogida, cantidad_articulos) VALUES
    ('F-2024-001', 'ORD-8821', 1, 1, 'En Almacen', '2024-05-24', '2024-05-25', 4),
    ('F-2024-002', 'ORD-8822', 2, 1, 'Cobrado', '2024-05-23', '2024-05-26', 2),
    ('F-2024-003', 'ORD-8823', 3, 2, 'Listo', '2024-05-22', '2024-05-27', 12),
    ('F-2024-004', 'ORD-8824', 4, 2, 'Pagado', '2024-05-21', '2024-05-28', 1),
    ('F-2024-005', 'ORD-8825', 5, 3, 'En Almacen', '2024-05-24', '2024-05-25', 5),
    ('F-2024-006', 'ORD-8826', 6, 2, 'En Almacen', '2024-05-24', '2024-05-26', 3),
    ('F-2024-007', 'ORD-8827', 7, 1, 'Listo', '2024-05-23', '2024-05-26', 8),
    ('F-2024-008', 'ORD-9012', 5, 3, 'Listo', '2024-05-24', '2024-05-26', 6),
    ('F-2024-009', 'ORD-9015', 6, 2, 'Listo', '2024-05-24', '2024-05-27', 4),
    ('F-2024-010', 'ORD-9022', 7, 1, 'Listo', '2024-05-24', '2024-05-28', 2),
    ('F-2024-011', 'ORD-9030', 1, 3, 'Entregada', '2024-05-24', '2024-05-24', 3),
    ('F-2024-012', 'ORD-9031', 2, 1, 'Entregada', '2024-05-24', '2024-05-24', 5),
    ('F-2024-013', 'ORD-9032', 3, 2, 'Revisada', '2024-05-23', '2024-05-25', 7),
    ('F-2024-014', 'ORD-9033', 8, 1, 'Cancelada', '2024-05-24', NULL, 10),
    ('F-2024-015', 'ORD-9034', 2, 1, 'Cancelada', '2024-05-24', NULL, 2);
END
GO

-- Detalle de facturas
IF NOT EXISTS (SELECT 1 FROM DetalleFactura)
BEGIN
    -- Factura 1
    INSERT INTO DetalleFactura (factura_id, producto_id, cantidad_original) VALUES
    (1, 1, 1), (1, 2, 2), (1, 3, 1), (1, 4, 1),
    -- Factura 2
    (2, 5, 1), (2, 6, 1),
    -- Factura 3
    (3, 1, 5), (3, 2, 5), (3, 3, 2),
    -- Factura 4
    (4, 7, 1),
    -- Factura 5
    (5, 4, 2), (5, 5, 3),
    -- Factura 6
    (6, 1, 1), (6, 2, 1), (6, 6, 1),
    -- Factura 7
    (7, 3, 4), (7, 7, 4),
    -- Factura 8
    (8, 1, 2), (8, 4, 2), (8, 5, 2),
    -- Factura 9
    (9, 2, 4),
    -- Factura 10
    (10, 1, 1), (10, 3, 1),
    -- Factura 11 (entregada)
    (11, 2, 3),
    -- Factura 12 (entregada)
    (12, 1, 2), (12, 5, 3),
    -- Factura 13
    (13, 3, 3), (13, 6, 4),
    -- Factura 14 (cancelada)
    (14, 1, 3), (14, 2, 4), (14, 3, 3),
    -- Factura 15 (cancelada)
    (15, 4, 1), (15, 5, 1);
END
GO

-- Cancelaciones de ejemplo
IF NOT EXISTS (SELECT 1 FROM Cancelaciones)
BEGIN
    INSERT INTO Cancelaciones (factura_id, motivo, fecha_cancelacion, usuario) VALUES
    (14, 'Error en el metodo de pago seleccionado por el cliente. Se procedera con una nueva factura.', '2024-05-24 08:20:00', 'admin'),
    (15, 'Falta de stock critico detectada al momento de la revision fisica en almacen.', '2024-05-24 10:45:00', 'admin'),
    ((SELECT id FROM Facturas WHERE numero = 'F-2024-005'), 'Duplicidad detectada en el sistema de facturacion local.', '2024-05-24 14:15:00', 'admin');
END
GO

-- Crear indices para mejorar rendimiento
CREATE INDEX IX_Facturas_Estado ON Facturas(estado);
CREATE INDEX IX_Facturas_Fecha ON Facturas(fecha_compra);
CREATE INDEX IX_Facturas_Cliente ON Facturas(cliente_id);
CREATE INDEX IX_Detalle_Factura ON DetalleFactura(factura_id);
CREATE INDEX IX_Cancelaciones_Fecha ON Cancelaciones(fecha_cancelacion);
CREATE INDEX IX_Despachos_Fecha ON Despachos(fecha_despacho);
GO
