import { criarPool } from './db.js';

const pool = criarPool();
try {
  // Idempotente: só insere se a tabela estiver vazia.
  const { rows } = await pool.query('SELECT count(*)::int AS n FROM tarefa');
  if (rows[0].n === 0) {
    await pool.query(
      `INSERT INTO tarefa (titulo, situacao) VALUES
       ('Revisar proposta', 'aberta'),
       ('Enviar relatorio', 'aberta'),
       ('Agendar reuniao', 'concluida')`,
    );
  }
  console.log('seed ok');
} finally {
  await pool.end();
}
