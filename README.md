# Tarefas (app modelo para o harness de jornadas)

App mínimo: lista de tarefas com título e situação (aberta/concluída). Sem login.

- `backend/`: Node (http nativo) + `pg`. Rotas `GET/POST /api/tarefas` e `PATCH /api/tarefas/:id`.
  Variáveis: `DATABASE_URL` (conexão PostgreSQL) e `PORT` (porta do back).
  Scripts: `npm run migrate`, `npm run seed`, `npm start`. Migração e seed são idempotentes.
- `frontend/`: Vue 3 + Vite, sem biblioteca de componentes. `npm run build` gera `dist/`.
  Chamadas só em caminho relativo `/api/...`.

Cada diretório tem o próprio `package-lock.json` (instalar com `npm ci --ignore-scripts`).
Sem workspaces, sem scripts de ciclo de vida, sem rede nem segredo.
