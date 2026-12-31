// Minimal JSON-file user store. Good enough for a practice app; swap for a real DB if needed.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const bcrypt = require('bcryptjs');

const DATA_DIR = path.join(__dirname, '..', 'data');
const USERS_FILE = path.join(DATA_DIR, 'users.json');

function readUsers() {
  try {
    return JSON.parse(fs.readFileSync(USERS_FILE, 'utf8'));
  } catch {
    return [];
  }
}

function writeUsers(users) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const tmp = `${USERS_FILE}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(users, null, 2));
  fs.renameSync(tmp, USERS_FILE);
}

function findByEmail(email) {
  const needle = String(email).trim().toLowerCase();
  return readUsers().find((u) => u.email === needle);
}

function findById(id) {
  return readUsers().find((u) => u.id === id);
}

function createUser({ firstName, lastName, email, password, gender, country, phone }) {
  const users = readUsers();
  const user = {
    id: crypto.randomUUID(),
    firstName: firstName.trim(),
    lastName: lastName.trim(),
    email: email.trim().toLowerCase(),
    passwordHash: bcrypt.hashSync(password, 10),
    gender,
    country,
    phone: phone || '',
    createdAt: new Date().toISOString(),
  };
  users.push(user);
  writeUsers(users);
  return user;
}

function verifyPassword(user, password) {
  return bcrypt.compareSync(password, user.passwordHash);
}

// Ensure a known demo account always exists so testers can log in immediately.
function seed() {
  if (!findByEmail('testuser@example.com')) {
    createUser({
      firstName: 'Test',
      lastName: 'User',
      email: 'testuser@example.com',
      password: 'Test@1234',
      gender: 'other',
      country: 'India',
      phone: '9999999999',
    });
  }
}

module.exports = { findByEmail, findById, createUser, verifyPassword, seed };
