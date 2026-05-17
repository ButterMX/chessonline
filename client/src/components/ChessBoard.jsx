import { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Chess } from 'chess.js';
import { pieceSymbols } from '../utils/pieces';
import { playMoveSound, playCaptureSound, playCheckSound } from '../utils/sounds';
import useGameStore from '../store/useGameStore';

const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
const ranks = ['8', '7', '6', '5', '4', '3', '2', '1'];

const Piece = ({ piece, isDragging }) => {
  const color = piece === piece.toUpperCase() ? 'white' : 'black';
  const symbol = pieceSymbols[piece];
  
  return (
    <motion.div
      className={`text-3xl sm:text-4xl md:text-5xl select-none cursor-grab active:cursor-grabbing
        ${color === 'white' ? 'text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]' : 'text-gray-900 drop-shadow-[0_2px_4px_rgba(255,255,255,0.3)]'}
        ${isDragging ? 'scale-125' : ''}`}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 1.2 }}
      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
    >
      {symbol}
    </motion.div>
  );
};

const ChessBoard = () => {
  const { gameState, playerColor, makeMove, isMyTurn } = useGameStore();
  const [selectedSquare, setSelectedSquare] = useState(null);
  const [legalMoves, setLegalMoves] = useState([]);
  const [lastMove, setLastMove] = useState({ from: null, to: null });
  const [boardFlipped, setBoardFlipped] = useState(false);

  useEffect(() => {
    setBoardFlipped(playerColor === 'b');
  }, [playerColor]);

  useEffect(() => {
    if (gameState?.moveHistory?.length > 0) {
      const last = gameState.moveHistory[gameState.moveHistory.length - 1];
      setLastMove({ from: last.from, to: last.to });
    }
  }, [gameState?.moveHistory]);

  const getChess = useCallback(() => {
    try {
      return new Chess(gameState?.fen || 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1');
    } catch {
      return new Chess();
    }
  }, [gameState?.fen]);

  const getPieceAt = useCallback((square) => {
    const chess = getChess();
    const piece = chess.get(square);
    if (!piece) return null;
    return piece.color === 'w' ? piece.type.toUpperCase() : piece.type;
  }, [getChess]);

  const handleSquareClick = useCallback((square) => {
    if (!isMyTurn()) return;

    const chess = getChess();
    const piece = chess.get(square);

    if (selectedSquare) {
      const move = { from: selectedSquare, to: square, promotion: 'q' };
      try {
        const result = chess.move(move);
        if (result) {
          const wasCapture = result.captured !== undefined;
          const wasCheck = chess.isCheck();
          
          makeMove(move);
          
          if (wasCapture) playCaptureSound();
          else playMoveSound();
          if (wasCheck) setTimeout(playCheckSound, 150);
          
          setSelectedSquare(null);
          setLegalMoves([]);
          return;
        }
      } catch {
        // Invalid move
      }

      if (piece && piece.color === (chess.turn() === 'w' ? 'w' : 'b')) {
        setSelectedSquare(square);
        const moves = chess.moves({ square, verbose: true });
        setLegalMoves(moves.map(m => m.to));
      } else {
        setSelectedSquare(null);
        setLegalMoves([]);
      }
    } else {
      if (piece && piece.color === chess.turn()) {
        setSelectedSquare(square);
        const moves = chess.moves({ square, verbose: true });
        setLegalMoves(moves.map(m => m.to));
      }
    }
  }, [selectedSquare, getChess, isMyTurn, makeMove]);

  const renderBoard = () => {
    const boardFiles = boardFlipped ? [...files].reverse() : files;
    const boardRanks = boardFlipped ? [...ranks].reverse() : ranks;

    return boardRanks.map((rank) =>
      boardFiles.map((file) => {
        const square = `${file}${rank}`;
        const fileIndex = files.indexOf(file);
        const rankIndex = ranks.indexOf(rank);
        const isLight = (fileIndex + rankIndex) % 2 === 0;
        const isSelected = selectedSquare === square;
        const isLegalMove = legalMoves.includes(square);
        const isLastMoveSquare = lastMove.from === square || lastMove.to === square;
        const piece = getPieceAt(square);
        const chess = getChess();
        const kingInCheck = chess.isCheck() && chess.turn() === (piece === 'K' ? 'w' : piece === 'k' ? 'b' : null);

        let bgClass = isLight ? 'bg-chess-light' : 'bg-chess-dark';
        if (isSelected) bgClass = isLight ? 'bg-chess-lightHover' : 'bg-chess-darkHover';
        else if (isLastMoveSquare) bgClass = isLight ? 'bg-yellow-200/70' : 'bg-yellow-600/50';

        if (kingInCheck) {
          bgClass = 'bg-red-500/60';
        }

        return (
          <button
            key={square}
            className={`relative aspect-square ${bgClass} flex items-center justify-center transition-colors duration-150`}
            onClick={() => handleSquareClick(square)}
          >
            {isLegalMove && !piece && (
              <div className="w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-black/20" />
            )}
            {isLegalMove && piece && (
              <div className="absolute inset-0 border-4 border-black/30 rounded-sm" />
            )}
            {piece && <Piece piece={piece} />}
            {rankIndex === (boardFlipped ? 0 : 7) && (
              <span className={`absolute bottom-0.5 right-1 text-[8px] sm:text-[10px] font-mono font-medium
                ${isLight ? 'text-chess-dark/70' : 'text-chess-light/70'}`}>
                {file}
              </span>
            )}
            {fileIndex === (boardFlipped ? 7 : 0) && (
              <span className={`absolute top-0.5 left-1 text-[8px] sm:text-[10px] font-mono font-medium
                ${isLight ? 'text-chess-dark/70' : 'text-chess-light/70'}`}>
                {rank}
              </span>
            )}
          </button>
        );
      })
    );
  };

  return (
    <div className="w-full max-w-[min(85vw,560px)] mx-auto">
      <div className="grid grid-cols-8 rounded-xl overflow-hidden shadow-2xl shadow-black/40 border-2 border-chess-border/50">
        <AnimatePresence>
          {renderBoard()}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ChessBoard;
