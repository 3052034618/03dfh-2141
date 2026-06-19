import type { Player } from '@/types';
import { getPersona } from '@/utils/persona';

interface PlayerAvatarProps {
  player: Player;
  size?: 'sm' | 'md' | 'lg';
  showTag?: boolean;
  showName?: boolean;
}

const sizeMap = {
  sm: 'w-10 h-10 text-lg',
  md: 'w-14 h-14 text-2xl',
  lg: 'w-20 h-20 text-4xl',
};

export function PlayerAvatar({ player, size = 'md', showTag = true, showName = false }: PlayerAvatarProps) {
  const persona = getPersona(player.personaTag);

  return (
    <div className="flex flex-col items-center gap-1">
      <div
        className={`${sizeMap[size]} rounded-full bg-gradient-to-br ${persona.color} flex items-center justify-center shadow-lg ring-2 ring-white/10 relative`}
      >
        <span>{player.avatar}</span>
        {player.confirmed && (
          <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-emerald-500 rounded-full flex items-center justify-center text-xs border-2 border-[#0F0A1F]">
            ✓
          </div>
        )}
      </div>
      {showName && <span className="text-xs text-white/80 font-medium">{player.name}</span>}
      {showTag && (
        <span className="text-[10px] text-white/60 bg-white/5 px-2 py-0.5 rounded-full whitespace-nowrap">
          {persona.emoji} {persona.name}
        </span>
      )}
    </div>
  );
}
