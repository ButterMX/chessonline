import { useRef, useEffect } from 'react';
import { ScrollText } from 'lucide-react';

const MoveHistory = ({ moves }) => {
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [moves]);

  if (!moves || moves.length === 0) {
    return (
      <div className="card p-4 h-full">
        <div className="flex items-center gap-2 mb-3">
          <ScrollText size={18} className="text-chess-textMuted" />
          <h3 className="font-semibold text-sm">Moves</h3>
        </div>
        <div className="flex items-center justify-center h-32 text-chess-textMuted text-sm">
          No moves yet
        </div>
      </div>
    );
  }

  const movePairs = [];
  for (let i = 0; i < moves.length; i += 2) {
    movePairs.push({
      number: Math.floor(i / 2) + 1,
      white: moves[i]?.san,
      black: moves[i + 1]?.san,
    });
  }

  return (
    <div className="card p-4 h-full flex flex-col">
      <div className="flex items-center gap-2 mb-3">
        <ScrollText size={18} className="text-chess-textMuted" />
        <h3 className="font-semibold text-sm">Moves</h3>
        <span className="ml-auto text-xs text-chess-textMuted">{moves.length}</span>
      </div>
      <div ref={scrollRef} className="flex-1 overflow-y-auto font-mono text-sm space-y-0.5 pr-1">
        {movePairs.map((pair) => (
          <div key={pair.number} className="flex items-center gap-2 py-1 px-2 rounded hover:bg-chess-surfaceHover/50 transition-colors">
            <span className="text-chess-textMuted w-8 text-right">{pair.number}.</span>
            <span className="w-16 font-medium">{pair.white}</span>
            <span className="w-16 font-medium text-chess-textMuted">{pair.black || ''}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MoveHistory;
