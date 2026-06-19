import { useState } from 'react';
import type { Seat, Player } from '@/types';
import { PlayerAvatar } from './PlayerAvatar';

interface SeatCircleProps {
  seat: Seat;
  player: Player | null;
  onDrop?: (seatId: string, playerId: string) => void;
  onClickSeat?: (seatId: string) => void;
  selectedPlayerId?: string | null;
}

export function SeatCircle({ seat, player, onDrop, onClickSeat, selectedPlayerId }: SeatCircleProps) {
  const [isOver, setIsOver] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsOver(true);
  };

  const handleDragLeave = () => setIsOver(false);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsOver(false);
    const playerId = e.dataTransfer.getData('playerId');
    if (playerId && onDrop) {
      onDrop(seat.id, playerId);
    }
  };

  const canReceive = selectedPlayerId && !player;

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={() => onClickSeat?.(seat.id)}
      className={`relative flex flex-col items-center gap-1 p-2 rounded-2xl transition-all duration-300
        ${isOver || canReceive ? 'bg-pink-500/20 scale-105' : 'hover:bg-white/5'}
        ${player ? '' : 'cursor-pointer'}`}
    >
      <div
        className={`w-20 h-20 md:w-24 md:h-24 rounded-full flex items-center justify-center transition-all duration-300
          ${player
            ? 'bg-gradient-to-br from-purple-800/60 to-fuchsia-800/60 ring-2 ring-pink-400/60'
            : isOver || canReceive
            ? 'border-4 border-dashed border-pink-400 bg-pink-500/10 shadow-[0_0_25px_rgba(236,72,153,0.4)] animate-pulse'
            : 'border-2 border-dashed border-white/20 bg-white/5 hover:border-white/40'
          }`}
      >
        {player ? (
          <PlayerAvatar player={player} size="md" showTag={false} />
        ) : (
          <span className="text-white/30 text-sm font-bold">座位 {seat.seatNumber}</span>
        )}
      </div>
      {player && (
        <span className="text-xs text-white/70 max-w-[80px] truncate">{player.name}</span>
      )}
    </div>
  );
}
