import { useEffect, useRef } from 'react';
import { io } from 'socket.io-client';
import useGameStore from '../store/useGameStore';
import toast from 'react-hot-toast';

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:3001';

export function useSocket() {
  const socketRef = useRef(null);
  const {
    setSocket, setConnected, setRoomCode, setPlayerColor,
    setGameState, setError, setGameOver, setShowDrawOffer,
    setPendingDrawOffer, reset, playerColor
  } = useGameStore();

  useEffect(() => {
    const socket = io(SOCKET_URL, {
      transports: ['websocket', 'polling'],
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionAttempts: 10,
    });

    socketRef.current = socket;
    setSocket(socket);

    socket.on('connect', () => {
      setConnected(true);
    });

    socket.on('disconnect', () => {
      setConnected(false);
    });

    socket.on('room_created', ({ code, color }) => {
      setRoomCode(code);
      setPlayerColor(color);
      toast.success('Room created! Share the code with your opponent.');
    });

    socket.on('room_joined', ({ code, color }) => {
      setRoomCode(code);
      setPlayerColor(color);
      toast.success('Joined the game!');
    });

    socket.on('room_full', () => {
      setError('Room is full');
      toast.error('This room is already full');
    });

    socket.on('room_not_found', () => {
      setError('Room not found');
      toast.error('Invalid room code');
    });

    socket.on('game_state', (state) => {
      setGameState(state);
    });

    socket.on('move_made', (data) => {
      setGameState((prev) => ({
        ...prev,
        fen: data.fen,
        turn: data.turn,
        isCheck: data.isCheck,
        isCheckmate: data.isCheckmate,
        isStalemate: data.isStalemate,
        isDraw: data.isDraw,
        status: data.status,
        capturedPieces: data.capturedPieces,
        moveHistory: data.moveHistory,
      }));
    });

    socket.on('move_invalid', ({ error }) => {
      toast.error(error);
    });

    socket.on('game_over', ({ status, winner }) => {
      setGameOver({ status, winner });
      if (status === 'checkmate') {
        if (winner === playerColor) {
          toast.success('Checkmate! You won!');
        } else {
          toast.error('Checkmate! You lost.');
        }
      } else if (status === 'resigned') {
        if (winner === playerColor) {
          toast.success('Opponent resigned! You won!');
        } else {
          toast.error('You resigned.');
        }
      } else if (status === 'stalemate') {
        toast('Stalemate! Draw.', { icon: '' });
      } else if (status === 'draw') {
        toast('Game drawn by agreement.', { icon: '' });
      }
    });

    socket.on('opponent_disconnected', () => {
      toast.error('Opponent disconnected');
    });

    socket.on('opponent_reconnected', () => {
      toast.success('Opponent reconnected');
    });

    socket.on('draw_offered', () => {
      setShowDrawOffer(true);
      toast('Opponent offers a draw', { duration: 5000 });
    });

    socket.on('draw_accepted', () => {
      toast('Draw accepted');
      setPendingDrawOffer(false);
    });

    socket.on('draw_declined', () => {
      toast('Draw declined');
      setPendingDrawOffer(false);
    });

    socket.on('error', (msg) => {
      toast.error(msg);
    });

    return () => {
      socket.disconnect();
      setSocket(null);
      setConnected(false);
    };
  }, []);

  return socketRef.current;
}
