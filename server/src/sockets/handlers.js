import { SERVER_EVENTS, CLIENT_EVENTS, GAME_STATUS, COLORS } from '../../../shared/constants.js';

export function setupSocketHandlers(io, gameManager) {
  io.on('connection', (socket) => {
    console.log(`Player connected: ${socket.id}`);

    socket.on(SERVER_EVENTS.CREATE_ROOM, () => {
      const room = gameManager.createRoom();
      room.addPlayer(socket.id, COLORS.WHITE);
      socket.join(room.code);
      socket.data.roomCode = room.code;

      socket.emit(CLIENT_EVENTS.ROOM_CREATED, {
        code: room.code,
        color: COLORS.WHITE,
      });

      socket.emit(CLIENT_EVENTS.GAME_STATE, {
        ...room.getGameState(),
        playerColor: COLORS.WHITE,
      });

      console.log(`Room created: ${room.code} by ${socket.id}`);
    });

    socket.on(SERVER_EVENTS.JOIN_ROOM, ({ code }) => {
      const roomCode = code?.toUpperCase();
      const room = gameManager.getRoom(roomCode);

      if (!room) {
        socket.emit(CLIENT_EVENTS.ROOM_NOT_FOUND);
        return;
      }

      if (Object.keys(room.players).length >= 2) {
        socket.emit(CLIENT_EVENTS.ROOM_FULL);
        return;
      }

      const whitePlayer = Object.values(room.players).find(p => p.color === COLORS.WHITE);
      const playerColor = whitePlayer ? COLORS.BLACK : COLORS.WHITE;

      room.addPlayer(socket.id, playerColor);
      socket.join(roomCode);
      socket.data.roomCode = roomCode;

      if (room.status === GAME_STATUS.WAITING) {
        room.status = GAME_STATUS.PLAYING;
      }

      socket.emit(CLIENT_EVENTS.ROOM_JOINED, {
        code: roomCode,
        color: playerColor,
      });

      io.to(roomCode).emit(CLIENT_EVENTS.GAME_STATE, {
        ...room.getGameState(),
      });

      console.log(`Player ${socket.id} joined room ${roomCode} as ${playerColor}`);
    });

    socket.on(SERVER_EVENTS.RECONNECT, ({ code }) => {
      const roomCode = code?.toUpperCase();
      const room = gameManager.getRoom(roomCode);

      if (!room || !room.players[socket.id]) {
        socket.emit(CLIENT_EVENTS.ROOM_NOT_FOUND);
        return;
      }

      room.reconnectPlayer(socket.id);
      socket.join(roomCode);
      socket.data.roomCode = roomCode;

      socket.emit(CLIENT_EVENTS.ROOM_JOINED, {
        code: roomCode,
        color: room.getPlayerColor(socket.id),
      });

      io.to(roomCode).emit(CLIENT_EVENTS.GAME_STATE, {
        ...room.getGameState(),
      });

      const opponentId = room.getOpponentSocketId(socket.id);
      if (opponentId) {
        io.to(opponentId).emit(CLIENT_EVENTS.OPPONENT_RECONNECTED);
      }

      console.log(`Player ${socket.id} reconnected to room ${roomCode}`);
    });

    socket.on(SERVER_EVENTS.MAKE_MOVE, ({ move }) => {
      const roomResult = gameManager.getRoomBySocket(socket.id);
      if (!roomResult) return;

      const { room } = roomResult;
      const result = room.makeMove(socket.id, move);

      if (!result.success) {
        socket.emit(CLIENT_EVENTS.MOVE_INVALID, { error: result.error });
        return;
      }

      io.to(roomResult.code).emit(CLIENT_EVENTS.MOVE_MADE, {
        move: result.move,
        fen: result.fen,
        isCheck: room.chess.isCheck(),
        isCheckmate: room.chess.isCheckmate(),
        isStalemate: room.chess.isStalemate(),
        isDraw: room.chess.isDraw(),
        capturedPieces: room.capturedPieces,
        moveHistory: room.moveHistory,
        turn: room.chess.turn(),
        status: room.status,
      });

      if (room.status !== GAME_STATUS.PLAYING) {
        let winner = null;
        if (room.status === GAME_STATUS.CHECKMATE) {
          winner = room.chess.turn() === 'w' ? COLORS.BLACK : COLORS.WHITE;
        }

        io.to(roomResult.code).emit(CLIENT_EVENTS.GAME_OVER, {
          status: room.status,
          winner,
          fen: room.chess.fen(),
        });
      }
    });

    socket.on(SERVER_EVENTS.RESIGN, () => {
      const roomResult = gameManager.getRoomBySocket(socket.id);
      if (!roomResult) return;

      const { room, code } = roomResult;
      const winnerColor = room.resign(socket.id);

      if (winnerColor) {
        io.to(code).emit(CLIENT_EVENTS.GAME_OVER, {
          status: GAME_STATUS.RESIGNED,
          winner: winnerColor,
          fen: room.chess.fen(),
        });
      }
    });

    socket.on(SERVER_EVENTS.OFFER_DRAW, () => {
      const roomResult = gameManager.getRoomBySocket(socket.id);
      if (!roomResult) return;

      const { room, code } = roomResult;
      room.drawOffer = socket.id;

      const opponentId = room.getOpponentSocketId(socket.id);
      if (opponentId) {
        io.to(opponentId).emit(CLIENT_EVENTS.DRAW_OFFERED);
      }
    });

    socket.on(SERVER_EVENTS.ACCEPT_DRAW, () => {
      const roomResult = gameManager.getRoomBySocket(socket.id);
      if (!roomResult) return;

      const { room, code } = roomResult;
      room.status = GAME_STATUS.DRAW;
      room.drawOffer = null;

      io.to(code).emit(CLIENT_EVENTS.DRAW_ACCEPTED);
      io.to(code).emit(CLIENT_EVENTS.GAME_OVER, {
        status: GAME_STATUS.DRAW,
        winner: null,
        fen: room.chess.fen(),
      });
    });

    socket.on(SERVER_EVENTS.DECLINE_DRAW, () => {
      const roomResult = gameManager.getRoomBySocket(socket.id);
      if (!roomResult) return;

      const { room, code } = roomResult;
      room.drawOffer = null;

      const offererId = room.getOpponentSocketId(socket.id);
      if (offererId) {
        io.to(offererId).emit(CLIENT_EVENTS.DRAW_DECLINED);
      }
    });

    socket.on('disconnect', () => {
      const roomResult = gameManager.getRoomBySocket(socket.id);
      if (!roomResult) return;

      const { room, code } = roomResult;
      const disconnectedColor = room.removePlayer(socket.id);

      const opponentId = room.getOpponentSocketId(socket.id);
      if (opponentId) {
        io.to(opponentId).emit(CLIENT_EVENTS.OPPONENT_DISCONNECTED);
      }

      if (room.isEmpty()) {
        gameManager.rooms.delete(code);
        console.log(`Room ${code} destroyed (empty)`);
      } else {
        io.to(code).emit(CLIENT_EVENTS.GAME_STATE, {
          ...room.getGameState(),
        });
      }

      console.log(`Player disconnected: ${socket.id}`);
    });
  });
}
