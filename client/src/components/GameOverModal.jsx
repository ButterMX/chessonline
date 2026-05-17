import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Swords, RotateCcw } from 'lucide-react';
import useGameStore from '../store/useGameStore';

const GameOverModal = () => {
  const { gameOver, playerColor, reset } = useGameStore();

  if (!gameOver) return null;

  const { status, winner } = gameOver;

  let title, message, icon;

  if (status === 'checkmate') {
    if (winner === playerColor) {
      title = 'Victory!';
      message = 'Checkmate! You won the game.';
      icon = <Trophy size={48} className="text-chess-primary" />;
    } else {
      title = 'Defeat';
      message = 'Checkmate. Better luck next time.';
      icon = <Swords size={48} className="text-chess-danger" />;
    }
  } else if (status === 'resigned') {
    if (winner === playerColor) {
      title = 'Victory!';
      message = 'Your opponent resigned.';
      icon = <Trophy size={48} className="text-chess-primary" />;
    } else {
      title = 'Resigned';
      message = 'You resigned the game.';
      icon = <Swords size={48} className="text-chess-danger" />;
    }
  } else if (status === 'stalemate') {
    title = 'Stalemate';
    message = 'The game is a draw by stalemate.';
    icon = <Swords size={48} className="text-chess-warning" />;
  } else if (status === 'draw') {
    title = 'Draw';
    message = 'The game ended in a draw.';
    icon = <Swords size={48} className="text-chess-warning" />;
  }

  const handlePlayAgain = () => {
    reset();
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          className="card p-8 sm:p-10 max-w-md w-full text-center"
          initial={{ scale: 0.9, y: 20, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.9, y: 20, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        >
          <motion.div
            className="w-20 h-20 mx-auto mb-6 rounded-full bg-chess-surface flex items-center justify-center"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          >
            {icon}
          </motion.div>

          <motion.h2
            className="text-3xl font-bold mb-3"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            {title}
          </motion.h2>

          <motion.p
            className="text-chess-textMuted mb-8"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            {message}
          </motion.p>

          <motion.button
            onClick={handlePlayAgain}
            className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-chess-primary text-white rounded-xl
              hover:bg-chess-primaryHover transition-all active:scale-95 font-semibold text-lg shadow-glow"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <RotateCcw size={20} />
            Play Again
          </motion.button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default GameOverModal;
