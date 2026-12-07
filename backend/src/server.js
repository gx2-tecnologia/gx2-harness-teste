import http from 'node:http';
import { criarPool } from './db.js';

const pool = criarPool();
const porta = Number(process.env.PORT || 3000);

function responder(res, status, corpo) {
  const texto = corpo === undefined ? '' : JSON.stringify(corpo);
  res.writeHead(status, { 'content-type': 'application/json; charset=utf-8' });
  res.end(texto);
}

function lerJson(req) {
  return new Promise((resolve, reject) => {
    let dados = '';
    req.on('data', (c) => {
      dados += c;
      if (dados.length > 10_000) reject(new Error('grande'));
    });
    req.on('end', () => {
      try {
        resolve(JSON.parse(dados || '{}'));
      } catch (e) {
        reject(e);
      }
    });
    req.on('error', reject);
  });
}

const servidor = http.createServer(async (req, res) => {
  try {
    const caminho = new URL(req.url, 'http://x').pathname;
    if (req.method === 'GET' && caminho === '/api/tarefas') {
      const { rows } = await pool.query('SELECT id, titulo, situacao FROM tarefa ORDER BY id');
      return responder(res, 200, rows);
    }
    if (req.method === 'POST' && caminho === '/api/tarefas') {
      const corpo = await lerJson(req);
      const titulo = typeof corpo.titulo === 'string' ? corpo.titulo.trim() : '';
      if (!titulo || titulo.length > 200) return responder(res, 400, { erro: 'titulo invalido' });
      const { rows } = await pool.query(
        'INSERT INTO tarefa (titulo) VALUES ($1) RETURNING id, titulo, situacao',
        [titulo],
      );
      return responder(res, 201, rows[0]);
    }
    const m = /^\/api\/tarefas\/(\d{1,9})$/.exec(caminho);
    if (req.method === 'PATCH' && m) {
      const { rows } = await pool.query(
        "UPDATE tarefa SET situacao = 'concluida' WHERE id = $1 RETURNING id, titulo, situacao",
        [Number(m[1])],
      );
      return rows.length ? responder(res, 200, rows[0]) : responder(res, 404, { erro: 'nao encontrada' });
    }
    return responder(res, 404, { erro: 'nao encontrado' });
  } catch {
    return responder(res, 500, { erro: 'erro interno' });
  }
});

servidor.listen(porta, () => console.log(`back na porta ${porta}`));
