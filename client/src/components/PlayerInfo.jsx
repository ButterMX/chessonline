import { motion } from 'framer-motion';
import { Crown, User, Wifi, WifiOff } from 'lucide-react';
import { pieceSymbols } from '../utils/pieces';

const pieceValues = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };

const CapturedPieces = ({ pieces, materialAdvantage }) => {
  if (!pieces || pieces.length === 0) return null;

  const sorted = [...pieces].sort((a, b) => pieceValues[b] - pieceValues[a]);

  return (
    <div className="flex flex-wrap items-center gap-0.5 min-h-[24px]">
      {sorted.map((piece, i) => (
        <span key={i} className="text-sm sm:text-base opacity-80">
          {pieceSymbols[piece]}
        </span>
      ))}
      {materialAdvantage > 0 && (
        <span className="text-xs font-semibold text-chess-textMuted ml-1">
          +{materialAdvantage}
        </span>
      )}
    </div>
  );
};

const PlayerInfo = ({ color, playerColor, gameState, isMyTurn }) => {
  if (!gameState) return null;

  const isCurrentPlayer = color === playerColor;
  const isActive = isMyTurn && isCurrentPlayer;
  const playerData = gameState.players?.find(p => p.color === color);
  const isConnected = playerData?.connected ?? true;

  const opponentColor = color === 'w' ? 'b' : 'w';
  const capturedByPlayer = gameState.capturedPieces?.[opponentColor] || [];
  const capturedByOpponent = gameState.capturedPieces?.[color] || [];

  const playerMaterial = capturedByPlayer.reduce((sum, p) => sum + (pieceValues[p] || 0), 0);
  const opponentMaterial = capturedByOpponent.reduce((sum, p) => sum + (pieceValues[p] || 0), 0);
  const materialAdvantage = playerMaterial - opponentMaterial;

  const kingSymbol = color === 'w' ? pieceSymbols.wK : pieceSymbols.bK;

  return (
    <motion.div
      className={`flex items-center gap-3 p-3 sm:p-4 rounded-xl transition-all duration-300
        ${isActive ? 'bg-chess-primary/10 border border-chess-primary/30' : 'bg-chess-surface/50 border border-transparent'}`}
      animate={isActive ? { scale: 1.02 } : { scale: 1 }}
    >
      <div className={`relative w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center text-2xl sm:text-3xl
        ${color === 'w' ? 'bg-gray-200' : 'bg-gray-700'}`}>
        {kingSymbol}
        {!isConnected && (
          <div className="absolute -top-1 -right-1 w-4 h-4 bg-chess-danger rounded-full flex items-center justify-center">
            <WifiOff size={10} className="text-white" />
          </div>
        )}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-sm sm:text-base truncate">
            {isCurrentPlayer ? 'You' : 'Opponent'}
          </span>
          <span className={`text-xs px-2 py-0.5 rounded-full font-medium
            ${color === 'w' ? 'bg-gray-200 text-gray-800' : 'bg-gray-700 text-gray-200'}`}>
            {color === 'w' ? 'White' : 'Black'}
          </span>
          {isActive && (
            <motion.span
              className="text-xs px-2 py-0.5 rounded-full bg-chess-primary/20 text-chess-primary font-medium"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              Thinking...
            </motion.span>
          )}
        </div>
        <CapturedPieces pieces={capturedByPlayer} materialAdvantage={materialAdvantage > 0 ? materialAdvantage : 0} />
      </div>

      {isActive && (
        <motion.div
          className="w-2 h-2 rounded-full bg-chess-primary"
          animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
      )}
    </motion.div>
  );
};

export default PlayerInfo;
