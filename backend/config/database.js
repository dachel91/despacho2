import sql from 'mssql';
import dotenv from 'dotenv';

dotenv.config();

const dbConfig = {
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  server: process.env.DB_SERVER,
  database: process.env.DB_NAME,
  port: parseInt(process.env.DB_PORT) || 1433,
  options: {
    encrypt: process.env.DB_ENCRYPT === 'true',
    trustServerCertificate: process.env.DB_TRUST_SERVER_CERTIFICATE === 'true',
    enableArithAbort: true,
    instanceName: process.env.DB_INSTANCE || undefined
  }
};

let pool = null;

export async function getConnection() {
  if (pool) {
    if (pool.connected) return pool;
    pool = null;
  }

  try {
    pool = await sql.connect(dbConfig);
    console.log('Conectado a SQL Server');
    return pool;
  } catch (error) {
    console.error('Error conectando a SQL Server:', error.message);
    throw error;
  }
}

export async function closeConnection() {
  if (pool) {
    await pool.close();
    pool = null;
  }
}

export { sql };
