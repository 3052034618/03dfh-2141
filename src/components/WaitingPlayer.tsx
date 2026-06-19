import type { Player } from '@/types';
import { PlayerAvatar } from './PlayerAvatar';
import { getPersona } from '@/utils/persona';

interface WaitingPlayerProps {
  player: Player;
  answers: string[];
  onDragStart?: (playerId: string) => void;
  onClick?: (playerId: string) => void;
  isSelected?: boolean;
}

export function WaitingPlayer({ player, answers, onDragStart, onClick, isSelected }: WaitingPlayerProps) {
  const persona = getPersona(player.personaTag);

  const handleDragStart = (e: React.DragEvent) => {
    e.dataTransfer.setData('playerId', player.id);
    e.dataTransfer.effectAllowed = 'move';
    onDragStart?.(player.id);
  };

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      onClick={() => onClick?.(player.id)}
      className={`flex-shrink-0 w-56 p-3 rounded-2xl cursor-grab active:cursor-grabbing transition-all duration-200 select-none
        ${isSelected
          ? 'bg-gradient-to-br from-pink-900/50 to-purple-900/50 ring-2 ring-pink-400 scale-[1.02] shadow-[0_0_20px_rgba(236,72,153,0.3)]'
          : 'bg-white/5 border border-white/10 hover:border-pink-400/40 hover:bg-white/10 hover:-translate-y-1'
        }`}
    >
      <div className="flex items-center gap-3 mb-2">
        <PlayerAvatar player={player} size="sm" showTag={false} />
        <div className="flex-1 min-w-0">
          <div className="text-sm font-bold text-white truncate">{player.name}</div>
          <div className={`text-[11px] bg-gradient-to-r ${persona.color} bg-clip-text text-transparent font-medium`}>
            {persona.emoji} {persona.name}
          </div>
        </div>
      </div>
      <div className="space-y-1">
        {answers.map((a, i) => (
          <div key={i} className="text-[11px] text-white/60 bg-black/20 rounded-lg px-2 py-1 line-clamp-1">
            Q{i + 1}: {a}
          </div>
        ))}
      </div>
    </div>
  );
}
