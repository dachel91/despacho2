# Sistema de Despacho Central

Sistema completo de gestión de despachos conectado a SQL Server local.

## Arquitectura

- **Backend**: Node.js + Express + mssql (SQL Server)
- **Frontend**: React + Vite + Tailwind CSS
- **Base de Datos**: SQL Server Local

## Módulos

1. **Despacho Central**: Listado de facturas con filtros por estado, búsqueda, y navegación a detalles.
2. **Reporte Operativo**: Contadores de facturas listas y despachadas, filtrado por fecha.
3. **Reporte de Cancelaciones**: Total de cancelaciones por fecha con motivos detallados.
4. **Reporte de Incidencias**: Formulario para registrar incidencias por producto.

## Endpoints API

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/facturas` | Lista de facturas (filtros: estado, buscar) |
| GET | `/api/facturas/:id` | Detalle de factura con productos |
| PUT | `/api/facturas/:id/estado` | Actualizar estado de factura |
| POST | `/api/facturas/:id/despachar` | Completar despacho |
| GET | `/api/reportes/operativo?fecha=` | Reporte operativo por fecha |
| GET | `/api/reportes/cancelaciones?fecha=` | Reporte cancelaciones por fecha |
| POST | `/api/incidencias` | Crear incidencia |
| GET | `/api/estados` | Estados disponibles |

## Instalación

### 1. Requisitos
- Node.js v18+
- SQL Server (con autenticación SQL habilitada)

### 2. Configurar Backend

```bash
cd backend
cp .env.example .env
# Editar .env con tus credenciales de SQL Server
npm install
```

### 3. Inicializar Base de Datos

Ejecuta el script `backend/db/init-db.sql` en SQL Server Management Studio o:

```bash
sqlcmd -S localhost -U sa -P contraseña -i backend/db/init-db.sql
```

### 4. Iniciar Backend

```bash
cd backend
npm start
# Servidor en http://localhost:3001
```

### 5. Configurar e Iniciar Frontend

```bash
cd frontend
npm install
npm run dev
# Aplicación en http://localhost:3000
```

## Estructura del Proyecto

```
├── backend/
│   ├── config/database.js
│   ├── controllers/
│   ├── db/init-db.sql
│   ├── routes/
│   ├── server.js
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/api.js
│   │   └── App.jsx
│   └── vite.config.js
└── README.md
```

## Variables de Entorno (Backend)

| Variable | Descripción |
|----------|-------------|
| DB_USER | Usuario de SQL Server |
| DB_PASSWORD | Contraseña |
| DB_SERVER | Servidor (localhost) |
| DB_NAME | Nombre de la BD (DespachoDB) |
| DB_PORT | Puerto (1433) |
| PORT | Puerto del servidor API (3001) |