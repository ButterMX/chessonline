import { Flag, Handshake, RotateCcw, Copy, Share2 } from 'lucide-react';
import { motion } from 'framer-motion';
import useGameStore from '../store/useGameStore';
import toast from 'react-hot-toast';

const GameControls = () => {
  const { resign, offerDraw, pendingDrawOffer, roomCode, gameState, isMyTurn } = useGameStore();

  const isGameOver = gameState?.status && gameState.status !== 'playing' && gameState.status !== 'waiting';

  const copyRoomCode = () => {
    if (roomCode) {
      navigator.clipboard.writeText(roomCode);
      toast.success('Room code copied!');
    }
  };

  const shareLink = () => {
    if (roomCode) {
      const url = `${window.location.origin}/play/${roomCode}`;
      navigator.clipboard.writeText(url);
      toast.success('Link copied!');
    }
  };

  if (isGameOver) return null;

  return (
    <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
      {roomCode && (
        <motion.div
          className="flex items-center gap-2 px-3 py-2 bg-chess-surface border border-chess-border rounded-lg"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className="text-xs text-chess-textMuted">Room:</span>
          <span className="font-mono font-bold text-sm">{roomCode}</span>
          <button onClick={copyRoomCode} className="p-1 hover:bg-chess-surfaceHover rounded transition-colors" title="Copy code">
            <Copy size={14} className="text-chess-textMuted" />
          </button>
          <button onClick={shareLink} className="p-1 hover:bg-chess-surfaceHover rounded transition-colors" title="Share link">
            <Share2 size={14} className="text-chess-textMuted" />
          </button>
        </motion.div>
      )}

      <motion.button
        onClick={offerDraw}
        disabled={pendingDrawOffer || !isMyTurn()}
        className="flex items-center gap-2 px-4 py-2 bg-chess-surface border border-chess-border rounded-lg 
          hover:bg-chess-surfaceHover disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200
          active:scale-95 text-sm font-medium"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <Handshake size={16} />
        Draw
      </motion.button>

      <motion.button
        onClick={resign}
        disabled={!isMyTurn()}
        className="flex items-center gap-2 px-4 py-2 bg-chess-danger/20 border border-chess-danger/30 rounded-lg 
          hover:bg-chess-danger/30 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200
          active:scale-95 text-sm font-medium text-chess-danger"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <Flag size={16} />
        Resign
      </motion.button>
    </div>
  );
};

export default GameControls;
