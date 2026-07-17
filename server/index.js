const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const bcrypt = require('bcrypt');
const cors = require('cors');
const express = require('express');

const PORT = process.env.PORT || 3333;
const SALT_ROUNDS = 10;
const DB_FILE = path.join(__dirname, 'users.json');

const app = express();
app.use(cors());
app.use(express.json());

// ---- persistência simples em arquivo JSON ----
function loadUsers() {
  try {
    return JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
  } catch {
    return [];
  }
}

function saveUsers(users) {
  fs.writeFileSync(DB_FILE, JSON.stringify(users, null, 2));
}

let users = loadUsers();

// tokens de sessão em memória (somem ao reiniciar o servidor)
const sessions = new Map();

function publicUser(user) {
  return { id: user.id, name: user.name, email: user.email };
}

function createSession(userId) {
  const token = crypto.randomBytes(32).toString('hex');
  sessions.set(token, userId);
  return token;
}

// ---- rotas ----
app.get('/health', (_req, res) => {
  res.json({ ok: true });
});

app.post('/auth/register', async (req, res) => {
  const { name, email, password } = req.body ?? {};

  if (!name?.trim() || !email?.trim() || !password) {
    return res.status(400).json({ error: 'Informe nome, e-mail e senha.' });
  }
  if (password.length < 6) {
    return res.status(400).json({ error: 'A senha precisa ter pelo menos 6 caracteres.' });
  }

  const normalizedEmail = email.trim().toLowerCase();
  if (users.some((u) => u.email === normalizedEmail)) {
    return res.status(409).json({ error: 'Já existe uma conta com esse e-mail.' });
  }

  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
  const user = {
    id: crypto.randomUUID(),
    name: name.trim(),
    email: normalizedEmail,
    passwordHash,
    createdAt: new Date().toISOString(),
  };

  users.push(user);
  saveUsers(users);

  const token = createSession(user.id);
  res.status(201).json({ token, user: publicUser(user) });
});

app.post('/auth/login', async (req, res) => {
  const { email, password } = req.body ?? {};

  if (!email?.trim() || !password) {
    return res.status(400).json({ error: 'Informe e-mail e senha.' });
  }

  const user = users.find((u) => u.email === email.trim().toLowerCase());
  const ok = user && (await bcrypt.compare(password, user.passwordHash));
  if (!ok) {
    return res.status(401).json({ error: 'E-mail ou senha incorretos.' });
  }

  const token = createSession(user.id);
  res.json({ token, user: publicUser(user) });
});

app.get('/auth/me', (req, res) => {
  const token = req.headers.authorization?.replace(/^Bearer\s+/i, '');
  const userId = token && sessions.get(token);
  const user = userId && users.find((u) => u.id === userId);
  if (!user) {
    return res.status(401).json({ error: 'Sessão inválida ou expirada.' });
  }
  res.json({ user: publicUser(user) });
});

app.listen(PORT, () => {
  console.log(`FazUnsPila API rodando em http://localhost:${PORT}`);
});
