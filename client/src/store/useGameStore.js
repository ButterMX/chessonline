import { create } from 'zustand';
import { Chess } from 'chess.js';

const useGameStore = create((set, get) => ({
  socket: null,
  connected: false,
  roomCode: null,
  playerColor: null,
  gameState: null,
  isLoading: false,
  error: null,
  showDrawOffer: false,
  pendingDrawOffer: false,
  gameOver: null,

  setSocket: (socket) => set({ socket }),
  setConnected: (connected) => set({ connected }),

  createRoom: () => {
    const { socket } = get();
    if (!socket) return;
    set({ isLoading: true, error: null });
    socket.emit('create_room');
  },

  joinRoom: (code) => {
    const { socket } = get();
    if (!socket) return;
    set({ isLoading: true, error: null });
    socket.emit('join_room', { code });
  },

  reconnect: (code) => {
    const { socket } = get();
    if (!socket) return;
    socket.emit('reconnect', { code });
  },

  makeMove: (move) => {
    const { socket } = get();
    if (!socket) return;
    socket.emit('make_move', { move });
  },

  resign: () => {
    const { socket } = get();
    if (!socket) return;
    socket.emit('resign');
  },

  offerDraw: () => {
    const { socket } = get();
    if (!socket) return;
    socket.emit('offer_draw');
    set({ pendingDrawOffer: true });
  },

  acceptDraw: () => {
    const { socket } = get();
    if (!socket) return;
    socket.emit('accept_draw');
    set({ showDrawOffer: false, pendingDrawOffer: false });
  },

  declineDraw: () => {
    const { socket } = get();
    if (!socket) return;
    socket.emit('decline_draw');
    set({ showDrawOffer: false });
  },

  setRoomCode: (code) => set({ roomCode: code }),
  setPlayerColor: (color) => set({ playerColor: color }),
  setGameState: (state) => set({ gameState: state, isLoading: false }),
  setError: (error) => set({ error, isLoading: false }),
  setGameOver: (gameOver) => set({ gameOver }),
  setShowDrawOffer: (show) => set({ showDrawOffer: show }),
  setPendingDrawOffer: (pending) => set({ pendingDrawOffer: pending }),

  reset: () => set({
    roomCode: null,
    playerColor: null,
    gameState: null,
    isLoading: false,
    error: null,
    showDrawOffer: false,
    pendingDrawOffer: false,
    gameOver: null,
  }),

  getLegalMoves: (square) => {
    const { gameState } = get();
    if (!gameState) return [];
    try {
      const chess = new Chess(gameState.fen);
      const moves = chess.moves({ square: square, verbose: true });
      return moves.map(m => m.to);
    } catch {
      return [];
    }
  },

  isMyTurn: () => {
    const { gameState, playerColor } = get();
    if (!gameState || !playerColor) return false;
    return gameState.turn === playerColor;
  },
}));

export default useGameStore;
