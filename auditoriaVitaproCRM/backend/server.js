const http = require('http');
const dotenv = require('dotenv');
const app = require('./app');
const { initDatabase } = require('./utils/bootstrap');

dotenv.config();

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    await initDatabase();
    const server = http.createServer(app);
    server.listen(PORT, () => {
      console.log(`Auditoria Vitapro CRM API running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error.message);
    process.exit(1);
  }
}

startServer();
