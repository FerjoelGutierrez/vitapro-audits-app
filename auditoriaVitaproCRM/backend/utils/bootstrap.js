const fs = require('fs');
const path = require('path');
const { pool } = require('../database');

async function initDatabase() {
  await testConnection();
  ensureUploadsDirectory();
}

async function testConnection() {
  try {
    await pool.query('SELECT 1');
    console.log('Database connection OK');
  } catch (error) {
    console.error('Database connection error:', error.message);
    throw error;
  }
}

function ensureUploadsDirectory() {
  const uploadPath = path.join(__dirname, '../../public/uploads');
  if (!fs.existsSync(uploadPath)) {
    fs.mkdirSync(uploadPath, { recursive: true });
  }
}

module.exports = {
  initDatabase
};
