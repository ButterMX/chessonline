import { Chess } from 'chess.js';
import { generateRoomCode, GAME_STATUS, COLORS } from '../../../shared/constants.js';

class Room {
  constructor(code) {
    this.code = code;
    this.players = {};
    this.chess = new Chess();
    this.status = GAME_STATUS.WAITING;
    this.createdAt = Date.now();
    this.lastActivity = Date.now();
    this.moveHistory = [];
    this.capturedPieces = { w: [], b: [] };
    this.drawOffer = null;
  }

  addPlayer(socketId, color) {
    if (Object.keys(this.players).length >= 2) return false;
    this.players[socketId] = { color, connected: true };
    this.lastActivity = Date.now();
    return true;
  }

  removePlayer(socketId) {
    if (this.players[socketId]) {
      this.players[socketId].connected = false;
      this.lastActivity = Date.now();
      return this.players[socketId].color;
    }
    return null;
  }

  reconnectPlayer(socketId) {
    if (this.players[socketId]) {
      this.players[socketId].connected = true;
      this.lastActivity = Date.now();
      return true;
    }
    return false;
  }

  getPlayerColor(socketId) {
    return this.players[socketId]?.color || null;
  }

  getOpponentColor(socketId) {
    const color = this.getPlayerColor(socketId);
    return color === COLORS.WHITE ? COLORS.BLACK : COLORS.WHITE;
  }

  getOpponentSocketId(socketId) {
    return Object.keys(this.players).find(id => id !== socketId);
  }

  isPlayerTurn(socketId) {
    const color = this.getPlayerColor(socketId);
    if (!color) return false;
    return (color === COLORS.WHITE && this.chess.turn() === 'w') ||
           (color === COLORS.BLACK && this.chess.turn() === 'b');
  }

  makeMove(socketId, move) {
    if (!this.isPlayerTurn(socketId)) return { success: false, error: 'Not your turn' };
    if (this.status !== GAME_STATUS.PLAYING) return { success: false, error: 'Game not in progress' };

    try {
      const result = this.chess.move(move);
      if (!result) return { success: false, error: 'Invalid move' };

      this.moveHistory.push({
        san: result.san,
        from: result.from,
        to: result.to,
        piece: result.piece,
        captured: result.captured,
        color: result.color,
        timestamp: Date.now(),
      });

      if (result.captured) {
        const capturedColor = result.color === 'w' ? 'b' : 'w';
        this.capturedPieces[capturedColor].push(result.captured);
      }

      this.updateStatus();
      this.lastActivity = Date.now();

      return { success: true, move: result, fen: this.chess.fen() };
    } catch (err) {
      return { success: false, error: 'Invalid move' };
    }
  }

  updateStatus() {
    if (this.chess.isCheckmate()) {
      this.status = GAME_STATUS.CHECKMATE;
    } else if (this.chess.isStalemate()) {
      this.status = GAME_STATUS.STALEMATE;
    } else if (this.chess.isDraw()) {
      this.status = GAME_STATUS.DRAW;
    }
  }

  getGameState() {
    return {
      fen: this.chess.fen(),
      turn: this.chess.turn(),
      status: this.status,
      isCheck: this.chess.isCheck(),
      isCheckmate: this.chess.isCheckmate(),
      isStalemate: this.chess.isStalemate(),
      isDraw: this.chess.isDraw(),
      moveHistory: this.moveHistory,
      capturedPieces: this.capturedPieces,
      players: Object.entries(this.players).map(([socketId, data]) => ({
        socketId,
        color: data.color,
        connected: data.connected,
      })),
    };
  }

  isEmpty() {
    return Object.values(this.players).every(p => !p.connected);
  }

  resign(socketId) {
    if (!this.players[socketId]) return null;
    this.status = GAME_STATUS.RESIGNED;
    const loserColor = this.players[socketId].color;
    return loserColor === COLORS.WHITE ? COLORS.BLACK : COLORS.WHITE;
  }
}

class GameManager {
  constructor() {
    this.rooms = new Map();
    this.cleanupInterval = setInterval(() => this.cleanup(), 60000);
  }

  createRoom() {
    let code;
    do {
      code = generateRoomCode();
    } while (this.rooms.has(code));

    const room = new Room(code);
    this.rooms.set(code, room);
    return room;
  }

  getRoom(code) {
    return this.rooms.get(code?.toUpperCase());
  }

  getRoomBySocket(socketId) {
    for (const [code, room] of this.rooms) {
      if (room.players[socketId]) return { code, room };
    }
    return null;
  }

  cleanup() {
    const now = Date.now();
    for (const [code, room] of this.rooms) {
      if (now - room.lastActivity > 3600000) {
        this.rooms.delete(code);
      }
    }
  }

  destroy() {
    clearInterval(this.cleanupInterval);
  }
}

export { Room, GameManager };
