import { useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Toaster } from 'react-hot-toast';
import { useSocket } from './hooks/useSocket';
import useGameStore from './store/useGameStore';
import Lobby from './components/Lobby';
import GameScreen from './components/GameScreen';
import LoadingScreen from './components/LoadingScreen';

function App() {
  useSocket();
  const { roomCode, gameState, isLoading, error, connected } = useGameStore();

  useEffect(() => {
    const path = window.location.pathname;
    const match = path.match(/^\/play\/([A-Z0-9]+)$/i);
    if (match && !roomCode) {
      const code = match[1].toUpperCase();
      setTimeout(() => {
        useGameStore.getState().joinRoom(code);
      }, 500);
    }
  }, []);

  const inGame = roomCode && gameState;

  return (
    <div className="min-h-screen bg-chess-bg">
      <AnimatePresence mode="wait">
        {isLoading && !gameState ? (
          <LoadingScreen key="loading" text="Connecting to server..." />
        ) : inGame ? (
          <GameScreen key="game" />
        ) : (
          <Lobby key="lobby" />
        )}
      </AnimatePresence>

      <Toaster
        position="top-center"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#1a1a24',
            color: '#e8e8ed',
            border: '1px solid #2a2a3a',
            borderRadius: '12px',
            fontSize: '14px',
          },
          success: {
            iconTheme: {
              primary: '#81b64c',
              secondary: '#1a1a24',
            },
          },
          error: {
            iconTheme: {
              primary: '#e74c3c',
              secondary: '#1a1a24',
            },
          },
        }}
      />
    </div>
  );
}

export default App;
