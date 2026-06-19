import { PERSONAS } from '@/utils/persona';
import type { PersonaTag } from '@/types';
import { useGameStore } from '@/store/useGameStore';

export function PersonaSelector() {
  const selectedPersona = useGameStore((s) => s.selectedPersona);
  const setSelectedPersona = useGameStore((s) => s.setSelectedPersona);

  return (
    <div className="w-full">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">🎭 选个你的剧本杀人设</h2>
        <p className="text-white/60">上车前先亮出身份，DM才好给你发角色~</p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
        {PERSONAS.map((p) => {
          const active = selectedPersona === p.tag;
          return (
            <button
              key={p.tag}
              onClick={() => setSelectedPersona(p.tag as PersonaTag)}
              className={`group relative p-5 md:p-6 rounded-3xl border-2 transition-all duration-300 text-left
                ${active
                  ? 'border-pink-400 bg-gradient-to-br from-purple-900/60 to-fuchsia-900/40 shadow-[0_0_30px_rgba(236,72,153,0.3)] scale-[1.02]'
                  : 'border-white/10 bg-white/5 hover:border-white/30 hover:bg-white/10 hover:-translate-y-1'
                }`}
            >
              <div className={`w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-gradient-to-br ${p.color} flex items-center justify-center text-3xl md:text-4xl mb-3 shadow-lg`}>
                {p.emoji}
              </div>
              <div className="text-lg md:text-xl font-bold text-white mb-1">{p.name}</div>
              <div className="text-xs md:text-sm text-white/60 leading-relaxed">{p.description}</div>
              {active && (
                <div className="absolute top-3 right-3 w-6 h-6 bg-pink-500 rounded-full flex items-center justify-center text-white text-sm animate-pulse">
                  ✓
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
