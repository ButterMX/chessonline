import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import { GameManager } from './game/GameManager.js';
import { setupSocketHandlers } from './sockets/handlers.js';

const app = express();
const httpServer = createServer(app);

const PORT = process.env.PORT || 3001;
const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5173';

app.use(cors({
  origin: CLIENT_URL,
  credentials: true,
}));

app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

const io = new Server(httpServer, {
  cors: {
    origin: CLIENT_URL,
    credentials: true,
    methods: ['GET', 'POST'],
  },
  pingTimeout: 60000,
  pingInterval: 25000,
});

const gameManager = new GameManager();

setupSocketHandlers(io, gameManager);

httpServer.listen(PORT, () => {
  console.log(`Chess server running on port ${PORT}`);
  console.log(`Client URL: ${CLIENT_URL}`);
});

process.on('SIGINT', () => {
  console.log('Shutting down server...');
  gameManager.destroy();
  httpServer.close(() => {
    process.exit(0);
  });
});
