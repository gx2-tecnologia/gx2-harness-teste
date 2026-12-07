import pg from 'pg';

// Conexão só pelo ambiente: DATABASE_URL (tipo database_url do gate).
export function criarPool() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error('DATABASE_URL ausente');
  return new pg.Pool({ connectionString: url, max: 4 });
}
