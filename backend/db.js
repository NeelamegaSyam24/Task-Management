const fs = require('fs/promises');
const path = require('path');
const bcrypt = require('bcryptjs');

const dataPath = path.join(__dirname, 'data', 'db.json');
const initialData = {
  users: [],
  tasks: []
};

async function ensureDatabase() {
  try {
    await fs.mkdir(path.dirname(dataPath), { recursive: true });
    await fs.access(dataPath);
  } catch {
    const data = { ...initialData };
    await fs.writeFile(dataPath, JSON.stringify(data, null, 2), 'utf8');
  }
}

async function readDatabase() {
  const raw = await fs.readFile(dataPath, 'utf8');
  return JSON.parse(raw);
}

async function writeDatabase(data) {
  await fs.writeFile(dataPath, JSON.stringify(data, null, 2), 'utf8');
}

async function getDatabase() {
  await ensureDatabase();
  return readDatabase();
}

async function addDefaultUser() {
  const db = await getDatabase();
  if (db.users.length === 0) {
    const passwordHash = await bcrypt.hash('demo123', 10);
    db.users.push({
      id: 'user-1',
      name: 'Demo User',
      email: 'demo@taskapp.local',
      passwordHash
    });
    await writeDatabase(db);
  }
}

module.exports = { ensureDatabase, getDatabase, writeDatabase, addDefaultUser };
