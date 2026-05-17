import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Menu, X } from 'lucide-react';
import ChessBoard from './ChessBoard';
import PlayerInfo from './PlayerInfo';
import MoveHistory from './MoveHistory';
import GameControls from './GameControls';
import DrawOfferModal from './DrawOfferModal';
import GameOverModal from './GameOverModal';
import useGameStore from '../store/useGameStore';

const GameScreen = () => {
  const { gameState, playerColor, reset, isLoading } = useGameStore();
  const [showMobileHistory, setShowMobileHistory] = useState(false);

  const isMyTurn = () => {
    if (!gameState || !playerColor) return false;
    return gameState.turn === playerColor;
  };

  const handleLeave = () => {
    if (confirm('Are you sure you want to leave the game?')) {
      reset();
    }
  };

  if (isLoading && !gameState) {
    return (
      <motion.div
        className="min-h-screen flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <div className="text-center">
          <motion.div
            className="w-16 h-16 mx-auto mb-4 relative"
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          >
            <div className="absolute inset-0 rounded-full border-4 border-chess-border border-t-chess-primary" />
          </motion.div>
          <p className="text-chess-textMuted">Loading game...</p>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      className="min-h-screen flex flex-col"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <header className="glass sticky top-0 z-40 px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <button
            onClick={handleLeave}
            className="flex items-center gap-2 text-chess-textMuted hover:text-chess-text transition-colors"
          >
            <ArrowLeft size={18} />
            <span className="hidden sm:inline">Leave</span>
          </button>

          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-chess-textMuted">Room:</span>
            <span className="font-mono font-bold">{gameState?.roomCode || ''}</span>
          </div>

          <button
            onClick={() => setShowMobileHistory(!showMobileHistory)}
            className="lg:hidden p-2 hover:bg-chess-surfaceHover rounded-lg transition-colors"
          >
            {showMobileHistory ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <main className="flex-1 flex flex-col lg:flex-row items-start justify-center gap-4 sm:gap-6 p-4 sm:p-6 max-w-7xl mx-auto w-full">
        <div className="w-full lg:flex-1 flex flex-col items-center gap-4">
          <PlayerInfo
            color={playerColor === 'w' ? 'b' : 'w'}
            playerColor={playerColor}
            gameState={gameState}
            isMyTurn={isMyTurn}
          />

          <ChessBoard />

          <PlayerInfo
            color={playerColor}
            playerColor={playerColor}
            gameState={gameState}
            isMyTurn={isMyTurn}
          />

          <GameControls />
        </div>

        <div className={`w-full lg:w-72 xl:w-80 ${showMobileHistory ? 'block' : 'hidden lg:block'}`}>
          <MoveHistory moves={gameState?.moveHistory || []} />
        </div>
      </main>

      <DrawOfferModal />
      <GameOverModal />
    </motion.div>
  );
};

export default GameScreen;
