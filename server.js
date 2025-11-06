const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

const DATA_DIR = path.join(__dirname, 'data');
const MESSAGES_FILE = path.join(DATA_DIR, 'messages.json');

function ensureDataFile() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(MESSAGES_FILE)) fs.writeFileSync(MESSAGES_FILE, '[]', 'utf8');
}

function readMessages() {
  ensureDataFile();
  try {
    const raw = fs.readFileSync(MESSAGES_FILE, 'utf8');
    return JSON.parse(raw || '[]');
  } catch (e) {
    console.error('Failed to read messages file', e);
    return [];
  }
}

function writeMessages(msgs) {
  ensureDataFile();
  fs.writeFileSync(MESSAGES_FILE, JSON.stringify(msgs, null, 2), 'utf8');
}

app.get('/api/messages', (req, res) => {
  const msgs = readMessages();
  res.json(msgs);
});

app.post('/api/messages', (req, res) => {
  const { name, phone, message } = req.body;
  if (!name || !message || !phone) {
    return res.status(400).json({ error: 'name, phone and message are required' });
  }
  const msgs = readMessages();
  const newMsg = {
    id: `MSG-${Date.now()}`,
    name,
    phone,
    message,
    date: new Date().toISOString(),
    read: false
  };
  msgs.unshift(newMsg);
  writeMessages(msgs);
  res.status(201).json(newMsg);
});

app.delete('/api/messages/:id', (req, res) => {
  const id = req.params.id;
  let msgs = readMessages();
  const before = msgs.length;
  msgs = msgs.filter(m => m.id !== id);
  if (msgs.length === before) return res.status(404).json({ error: 'not found' });
  writeMessages(msgs);
  res.json({ success: true });
});

app.listen(PORT, () => {
  console.log(`Message API server listening on http://localhost:${PORT}`);
});
