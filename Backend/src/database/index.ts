import { Pool, PoolClient, QueryResult } from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const getBoolean = (v?: string) => v === 'true' || v === '1' || v === 'yes';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || undefined,
  host: process.env.DB_HOST,
  port: process.env.DB_PORT ? parseInt(process.env.DB_PORT, 10) : undefined,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  max: process.env.DB_POOL_MAX ? parseInt(process.env.DB_POOL_MAX, 10) : 10,
  idleTimeoutMillis: process.env.DB_IDLE_TIMEOUT ? parseInt(process.env.DB_IDLE_TIMEOUT, 10) : 30000,
  ssl: getBoolean(process.env.DB_SSL) ? { rejectUnauthorized: false } : false,
});

// ✅ Prueba de conexión inmediata
pool.connect()
  .then(client => {
    console.log('✅ Conectado correctamente a PostgreSQL');
    client.release();
  })
  .catch(err => {
    console.error('❌ Error conectando a PostgreSQL:', err.message);
  });
  
pool.on('error', (err: Error) => {
  // Unhandled errors on idle clients
  // Log to console; an application-level logger could be used here
  // Don't exit process here to allow graceful handling upstream
  // eslint-disable-next-line no-console
  console.error('Unexpected idle client error', err);
});

export async function query<T = any>(text: string, params?: any[]): Promise<QueryResult<T>> {
  return pool.query<T>(text, params);
}

export async function getClient(): Promise<PoolClient> {
  return pool.connect();
}

export { pool };

export default { query, getClient, pool };
