import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Swords, Users, Copy, Share2, ChevronRight } from 'lucide-react';
import useGameStore from '../store/useGameStore';
import toast from 'react-hot-toast';

const Lobby = () => {
  const [mode, setMode] = useState(null);
  const [roomCode, setRoomCode] = useState('');
  const { createRoom, joinRoom, isLoading, roomCode: createdRoomCode } = useGameStore();

  const handleCreate = () => {
    createRoom();
  };

  const handleJoin = () => {
    if (!roomCode.trim()) {
      toast.error('Please enter a room code');
      return;
    }
    joinRoom(roomCode.trim().toUpperCase());
  };

  const copyRoomCode = () => {
    if (createdRoomCode) {
      navigator.clipboard.writeText(createdRoomCode);
      toast.success('Room code copied!');
    }
  };

  const shareLink = () => {
    if (createdRoomCode) {
      const url = `${window.location.origin}/play/${createdRoomCode}`;
      navigator.clipboard.writeText(url);
      toast.success('Share link copied!');
    }
  };

  return (
    <motion.div
      className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="text-center mb-12"
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
      >
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-chess-primary/20 flex items-center justify-center">
            <Swords size={28} className="text-chess-primary" />
          </div>
        </div>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-3">
          <span className="text-gradient">Chess Arena</span>
        </h1>
        <p className="text-chess-textMuted text-lg">Play chess online in real-time</p>
      </motion.div>

      <AnimatePresence mode="wait">
        {!mode && (
          <motion.div
            key="main"
            className="w-full max-w-md space-y-4"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
          >
            <motion.button
              onClick={() => setMode('create')}
              className="w-full card p-6 flex items-center gap-4 hover:border-chess-primary/50 transition-all duration-300 group"
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="w-14 h-14 rounded-xl bg-chess-primary/20 flex items-center justify-center group-hover:bg-chess-primary/30 transition-colors">
                <Swords size={28} className="text-chess-primary" />
              </div>
              <div className="text-left flex-1">
                <h3 className="text-lg font-semibold">Create Game</h3>
                <p className="text-sm text-chess-textMuted">Start a new game and invite a friend</p>
              </div>
              <ChevronRight size={20} className="text-chess-textMuted group-hover:text-chess-primary transition-colors" />
            </motion.button>

            <motion.button
              onClick={() => setMode('join')}
              className="w-full card p-6 flex items-center gap-4 hover:border-chess-accent/50 transition-all duration-300 group"
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="w-14 h-14 rounded-xl bg-chess-accent/20 flex items-center justify-center group-hover:bg-chess-accent/30 transition-colors">
                <Users size={28} className="text-chess-accent" />
              </div>
              <div className="text-left flex-1">
                <h3 className="text-lg font-semibold">Join Game</h3>
                <p className="text-sm text-chess-textMuted">Enter a room code to join</p>
              </div>
              <ChevronRight size={20} className="text-chess-textMuted group-hover:text-chess-accent transition-colors" />
            </motion.button>
          </motion.div>
        )}

        {mode === 'create' && (
          <motion.div
            key="create"
            className="w-full max-w-md card p-6 sm:p-8"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
          >
            <h2 className="text-2xl font-bold mb-6">Create Game</h2>
            
            {!createdRoomCode ? (
              <button
                onClick={handleCreate}
                disabled={isLoading}
                className="w-full btn-primary text-lg py-4 disabled:opacity-50"
              >
                {isLoading ? 'Creating...' : 'Create New Game'}
              </button>
            ) : (
              <motion.div
                className="space-y-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <div className="p-4 bg-chess-bg rounded-xl border border-chess-border">
                  <p className="text-sm text-chess-textMuted mb-2">Room Code</p>
                  <div className="flex items-center gap-3">
                    <span className="text-3xl font-mono font-bold tracking-wider">{createdRoomCode}</span>
                    <button onClick={copyRoomCode} className="p-2 hover:bg-chess-surfaceHover rounded-lg transition-colors">
                      <Copy size={18} className="text-chess-textMuted" />
                    </button>
                  </div>
                </div>

                <div className="p-4 bg-chess-bg rounded-xl border border-chess-border">
                  <p className="text-sm text-chess-textMuted mb-2">Share Link</p>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-mono truncate flex-1 text-chess-textMuted">
                      {window.location.origin}/play/{createdRoomCode}
                    </span>
                    <button onClick={shareLink} className="p-2 hover:bg-chess-surfaceHover rounded-lg transition-colors">
                      <Share2 size={18} className="text-chess-textMuted" />
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-chess-warning">
                  <motion.div
                    className="w-2 h-2 rounded-full bg-chess-warning"
                    animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                  <span className="text-sm">Waiting for opponent...</span>
                </div>
              </motion.div>
            )}

            <button
              onClick={() => setMode(null)}
              className="w-full mt-4 text-chess-textMuted hover:text-chess-text transition-colors text-sm"
            >
              Back
            </button>
          </motion.div>
        )}

        {mode === 'join' && (
          <motion.div
            key="join"
            className="w-full max-w-md card p-6 sm:p-8"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
          >
            <h2 className="text-2xl font-bold mb-6">Join Game</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-chess-textMuted mb-2">Room Code</label>
                <input
                  type="text"
                  value={roomCode}
                  onChange={(e) => setRoomCode(e.target.value.toUpperCase().slice(0, 6))}
                  onKeyDown={(e) => e.key === 'Enter' && handleJoin()}
                  placeholder="ABC123"
                  className="input-field text-center text-2xl font-mono tracking-widest uppercase"
                  maxLength={6}
                  autoFocus
                />
              </div>

              <button
                onClick={handleJoin}
                disabled={isLoading || roomCode.length < 4}
                className="w-full btn-primary text-lg py-4 disabled:opacity-50"
              >
                {isLoading ? 'Joining...' : 'Join Game'}
              </button>
            </div>

            <button
              onClick={() => setMode(null)}
              className="w-full mt-4 text-chess-textMuted hover:text-chess-text transition-colors text-sm"
            >
              Back
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Lobby;
