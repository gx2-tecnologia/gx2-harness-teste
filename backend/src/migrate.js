import { criarPool } from './db.js';

const pool = criarPool();
try {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS tarefa (
      id serial PRIMARY KEY,
      titulo text NOT NULL,
      situacao text NOT NULL DEFAULT 'aberta' CHECK (situacao IN ('aberta', 'concluida'))
    )`);
  console.log('migracao ok');
} finally {
  await pool.end();
}
