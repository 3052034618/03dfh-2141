import { useState } from 'react';
import { Car, Search } from 'lucide-react';
import { useGameStore } from '@/store/useGameStore';
import { PersonaSelector } from '@/components/PersonaSelector';
import { CarCard } from '@/components/CarCard';
import { SCRIPT_TYPES } from '@/utils/persona';
import type { ScriptType } from '@/types';

export function LobbyPage() {
  const selectedPersona = useGameStore((s) => s.selectedPersona);
  const cars = useGameStore((s) => s.cars);
  const [filterType, setFilterType] = useState<ScriptType | 'all'>('all');

  const filteredCars =
    filterType === 'all' ? cars : cars.filter((c) => c.scriptType === filterType);

  if (!selectedPersona) {
    return (
      <div className="min-h-screen p-4 md:p-8 flex items-center justify-center">
        <div className="w-full max-w-4xl">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/70 text-sm mb-4">
              <Car size={16} className="text-pink-400" />
              开车大厅 · 同城DM邀约
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
              🚗 剧本杀，开车啦！
            </h1>
            <p className="text-white/60 max-w-md mx-auto">
              告别群聊接龙，用更有仪式感的方式找同好、等发车
            </p>
          </div>
          <PersonaSelector />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-3xl md:text-4xl font-bold text-white">🚗 开车大厅</h1>
              <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-medium border border-emerald-500/30">
                {cars.length} 个车队正在招募
              </span>
            </div>
            <p className="text-white/60">选择你感兴趣的车队，上车出发~</p>
          </div>
          <div className="relative">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
            <input
              placeholder="搜索车队名、剧本、DM..."
              className="w-full md:w-80 pl-11 pr-4 py-3 rounded-2xl bg-white/5 border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:border-pink-400/50 transition-colors"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          <button
            onClick={() => setFilterType('all')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              filterType === 'all'
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                : 'bg-white/5 text-white/70 border border-white/10 hover:bg-white/10'
            }`}
          >
            🎯 全部
          </button>
          {SCRIPT_TYPES.map((t) => (
            <button
              key={t.type}
              onClick={() => setFilterType(t.type)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                filterType === t.type
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                  : `${t.color} border hover:opacity-80`
              }`}
            >
              {t.emoji} {t.name}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {filteredCars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>

        {filteredCars.length === 0 && (
          <div className="text-center py-20 text-white/40">
            <div className="text-5xl mb-4">🚙💨</div>
            <p>暂时没有这类车队，换个类型看看？</p>
          </div>
        )}
      </div>
    </div>
  );
}
