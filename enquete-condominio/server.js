const express = require('express');
const Database = require('better-sqlite3');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'cond2025';

// Banco de dados SQLite
const db = new Database('enquete.db');

// Cria tabela se não existir
db.exec(`
  CREATE TABLE IF NOT EXISTS respostas (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    apartamento TEXT NOT NULL UNIQUE,
    opcao TEXT NOT NULL,
    frequencia TEXT NOT NULL,
    criado_em TEXT NOT NULL
  )
`);

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ── Rotas da API ──────────────────────────────────────────────

// Verifica se apartamento já votou
app.get('/api/check/:apto', (req, res) => {
  const apto = req.params.apto.trim().toUpperCase();
  const row = db.prepare('SELECT id FROM respostas WHERE apartamento = ?').get(apto);
  res.json({ jaRespondeu: !!row });
});

// Envia resposta
app.post('/api/resposta', (req, res) => {
  const { nome, apartamento, opcao, frequencia } = req.body;

  if (!nome || !apartamento || !opcao || !frequencia) {
    return res.status(400).json({ erro: 'Todos os campos são obrigatórios.' });
  }

  const apto = apartamento.trim().toUpperCase();
  const criado_em = new Date().toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' });

  try {
    db.prepare(
      'INSERT INTO respostas (nome, apartamento, opcao, frequencia, criado_em) VALUES (?, ?, ?, ?, ?)'
    ).run(nome.trim(), apto, opcao, frequencia, criado_em);

    res.json({ sucesso: true });
  } catch (err) {
    if (err.message.includes('UNIQUE')) {
      return res.status(409).json({ erro: 'Este apartamento já respondeu a enquete.' });
    }
    res.status(500).json({ erro: 'Erro interno.' });
  }
});

// Login admin
app.post('/api/admin/login', (req, res) => {
  const { senha } = req.body;
  if (senha === ADMIN_PASSWORD) {
    res.json({ ok: true });
  } else {
    res.status(401).json({ erro: 'Senha incorreta.' });
  }
});

// Lista todas as respostas (protegida por senha no header)
app.get('/api/admin/respostas', (req, res) => {
  const senha = req.headers['x-admin-senha'];
  if (senha !== ADMIN_PASSWORD) {
    return res.status(401).json({ erro: 'Não autorizado.' });
  }
  const rows = db.prepare('SELECT * FROM respostas ORDER BY id DESC').all();
  res.json(rows);
});

// Deleta uma resposta
app.delete('/api/admin/respostas/:id', (req, res) => {
  const senha = req.headers['x-admin-senha'];
  if (senha !== ADMIN_PASSWORD) {
    return res.status(401).json({ erro: 'Não autorizado.' });
  }
  db.prepare('DELETE FROM respostas WHERE id = ?').run(req.params.id);
  res.json({ ok: true });
});

// Limpa todas as respostas
app.delete('/api/admin/respostas', (req, res) => {
  const senha = req.headers['x-admin-senha'];
  if (senha !== ADMIN_PASSWORD) {
    return res.status(401).json({ erro: 'Não autorizado.' });
  }
  db.prepare('DELETE FROM respostas').run();
  res.json({ ok: true });
});

// Qualquer outra rota → index.html (SPA)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`\n✅ Servidor rodando em http://localhost:${PORT}`);
  console.log(`🔑 Senha admin: ${ADMIN_PASSWORD}`);
  console.log(`📊 Painel admin: http://localhost:${PORT}/#admin\n`);
});
