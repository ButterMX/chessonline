import { motion, AnimatePresence } from 'framer-motion';
import { Handshake, Check, X } from 'lucide-react';
import useGameStore from '../store/useGameStore';

const DrawOfferModal = () => {
  const { showDrawOffer, acceptDraw, declineDraw, pendingDrawOffer } = useGameStore();

  return (
    <AnimatePresence>
      {(showDrawOffer || pendingDrawOffer) && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="card p-6 sm:p-8 max-w-sm mx-4 text-center"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
          >
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-chess-warning/20 flex items-center justify-center">
              <Handshake size={32} className="text-chess-warning" />
            </div>
            <h3 className="text-xl font-bold mb-2">Draw Offered</h3>
            <p className="text-chess-textMuted mb-6">
              {pendingDrawOffer
                ? 'Waiting for opponent to respond...'
                : 'Your opponent offers a draw. Accept?'}
            </p>
            {showDrawOffer && (
              <div className="flex gap-3">
                <button
                  onClick={acceptDraw}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-chess-primary text-white rounded-xl
                    hover:bg-chess-primaryHover transition-all active:scale-95 font-semibold"
                >
                  <Check size={18} />
                  Accept
                </button>
                <button
                  onClick={declineDraw}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-chess-surface border border-chess-border rounded-xl
                    hover:bg-chess-surfaceHover transition-all active:scale-95 font-semibold"
                >
                  <X size={18} />
                  Decline
                </button>
              </div>
            )}
            {pendingDrawOffer && (
              <div className="flex items-center justify-center gap-2 text-chess-textMuted">
                <motion.div
                  className="w-2 h-2 rounded-full bg-chess-warning"
                  animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
                Waiting...
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default DrawOfferModal;
