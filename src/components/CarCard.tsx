import { useNavigate } from 'react-router-dom';
import { Clock, MapPin, Users } from 'lucide-react';
import type { Car } from '@/types';
import { getScriptType } from '@/utils/persona';

interface CarCardProps {
  car: Car;
}

export function CarCard({ car }: CarCardProps) {
  const navigate = useNavigate();
  const scriptType = getScriptType(car.scriptType);
  const filledSeats = car.seats.filter((s) => s.playerId).length;
  const remaining = car.totalSeats - filledSeats;

  return (
    <div
      onClick={() => navigate(`/room/${car.id}`)}
      className="group cursor-pointer relative rounded-3xl overflow-hidden bg-gradient-to-br from-white/10 to-white/5 border border-white/10 backdrop-blur-sm hover:border-pink-500/40 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(236,72,153,0.2)]"
    >
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-amber-500" />
      <div className="p-5 md:p-6">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="text-xl md:text-2xl font-bold text-white mb-1 group-hover:text-pink-300 transition-colors">
              🚗 {car.name}
            </h3>
            <div className="text-white/70 text-sm">{car.scriptName}</div>
          </div>
          <span className={`px-3 py-1 rounded-full text-xs font-medium border ${scriptType.color}`}>
            {scriptType.emoji} {scriptType.name}
          </span>
        </div>

        <div className="mb-4 text-amber-300/90 text-sm font-medium">{car.atmosphere}</div>

        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-white/70 text-sm">
            <Clock size={14} className="text-pink-400" />
            <span>{car.startTime}</span>
          </div>
          <div className="flex items-center gap-2 text-white/70 text-sm">
            <MapPin size={14} className="text-purple-400" />
            <span className="truncate">{car.location}</span>
          </div>
          <div className="flex items-center gap-2 text-white/70 text-sm">
            <Users size={14} className="text-amber-400" />
            <span className="font-mono">¥{car.fee} / 人</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-white/10">
          <div className="flex items-center gap-1">
            {Array.from({ length: car.totalSeats }).map((_, i) => (
              <div
                key={i}
                className={`w-2.5 h-2.5 rounded-full transition-colors ${
                  i < filledSeats ? 'bg-pink-500' : 'bg-white/15'
                }`}
              />
            ))}
          </div>
          {remaining > 0 ? (
            <span className="px-3 py-1 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs font-bold animate-pulse">
              还差 {remaining} 人
            </span>
          ) : (
            <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/40">
              满员 ✓
            </span>
          )}
        </div>
      </div>

      <div className="absolute top-4 right-4 text-5xl opacity-10 group-hover:opacity-20 transition-opacity pointer-events-none select-none">
        {scriptType.emoji}
      </div>
    </div>
  );
}
