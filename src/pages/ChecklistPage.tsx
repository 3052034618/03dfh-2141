import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Clock, MapPin, Wallet, CalendarCheck } from 'lucide-react';
import { useGameStore } from '@/store/useGameStore';
import { PlayerAvatar } from '@/components/PlayerAvatar';
import { getScriptType } from '@/utils/persona';

export function ChecklistPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const getCar = useGameStore((s) => s.getCar);
  const confirmAttendance = useGameStore((s) => s.confirmAttendance);
  const currentPlayer = useGameStore((s) => s.currentPlayer);
  const getPlayerById = useGameStore((s) => s.getPlayerById);

  const car = id ? getCar(id) : undefined;
  if (!car) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white/60">
        <div className="text-center">
          <div className="text-6xl mb-4">🤔</div>
          <p className="mb-4">没找到这个车队</p>
          <Link to="/lobby" className="text-pink-400 hover:underline">
            回大厅看看
          </Link>
        </div>
      </div>
    );
  }

  const scriptType = getScriptType(car.scriptType);
  const seatedPlayers = car.seats
    .filter((s) => s.playerId)
    .map((s) => getPlayerById(s.playerId!))
    .filter(Boolean);

  const confirmedCount = seatedPlayers.filter((p) => p?.confirmed).length;
  const allConfirmed = confirmedCount === seatedPlayers.length && seatedPlayers.length > 0;

  const handleConfirm = () => {
    if (!currentPlayer) return;
    confirmAttendance(car.id, currentPlayer.id);
  };

  const isCurrentSeated = seatedPlayers.some((p) => p?.id === currentPlayer?.id);
  const currentConfirmed = currentPlayer?.confirmed;

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-3xl mx-auto">
        <button
          onClick={() => navigate(`/room/${car.id}`)}
          className="inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors mb-6"
        >
          <ArrowLeft size={18} />
          返回车队
        </button>

        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/20 text-emerald-300 text-sm font-medium border border-emerald-500/30 mb-4">
            <CalendarCheck size={16} />
            集合清单 · 准备出发
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-2">
            🚗 {car.name}
          </h1>
          <div className="text-lg text-pink-300 mb-1">{car.scriptName}</div>
          <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium border ${scriptType.color}`}>
            {scriptType.emoji} {scriptType.name}
          </span>
        </div>

        <div className="space-y-4 mb-8">
          <div className="rounded-3xl bg-gradient-to-br from-purple-900/40 to-fuchsia-900/30 border border-white/10 p-5 md:p-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-pink-500 to-orange-500 flex items-center justify-center shadow-lg">
                <Clock size={24} className="text-white" />
              </div>
              <div className="flex-1">
                <div className="text-xs text-white/50 mb-1">开车时间</div>
                <div className="text-xl md:text-2xl font-bold text-white">{car.startTime}</div>
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-gradient-to-br from-indigo-900/40 to-blue-900/30 border border-white/10 p-5 md:p-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center shadow-lg">
                <MapPin size={24} className="text-white" />
              </div>
              <div className="flex-1">
                <div className="text-xs text-white/50 mb-1">集合地点</div>
                <div className="text-lg md:text-xl font-bold text-white">{car.location}</div>
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-gradient-to-br from-amber-900/40 to-orange-900/30 border border-white/10 p-5 md:p-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500 to-yellow-500 flex items-center justify-center shadow-lg">
                <Wallet size={24} className="text-white" />
              </div>
              <div className="flex-1">
                <div className="text-xs text-white/50 mb-1">人均费用</div>
                <div className="text-xl md:text-2xl font-bold text-amber-300">
                  ¥ {car.fee}
                  <span className="text-sm text-white/50 font-normal ml-2">· 到店支付</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-3xl bg-white/5 border border-white/10 p-5 md:p-6 mb-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xl font-bold text-white">👥 同车乘客</h2>
            <span className="text-xs text-white/60">
              {confirmedCount} / {seatedPlayers.length} 已确认
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {seatedPlayers.map((p) => p && <PlayerAvatar key={p.id} player={p} size="md" showName />)}
          </div>
        </div>

        <div className="rounded-3xl bg-gradient-to-br from-pink-900/30 to-purple-900/30 border border-pink-500/30 p-5 md:p-8">
          {allConfirmed ? (
            <div className="text-center">
              <div className="text-6xl mb-4 animate-bounce">🚗💨</div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">全员就绪，准备出发！</h3>
              <p className="text-white/70 mb-6">
                {car.dmAvatar} {car.dmName} 正在联系你确认最终细节~
              </p>
              <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-500 text-white font-bold shadow-lg">
                ✓ 全员确认完成
              </div>
            </div>
          ) : isCurrentSeated ? (
            <div className="text-center">
              {currentConfirmed ? (
                <>
                  <div className="text-5xl mb-3">✅</div>
                  <h3 className="text-xl md:text-2xl font-bold text-white mb-2">你已确认集合！</h3>
                  <p className="text-white/60 mb-4">
                    等待其他 {seatedPlayers.length - confirmedCount} 位小伙伴确认...
                  </p>
                  <div className="w-full bg-white/10 rounded-full h-2 mb-2 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-500"
                      style={{ width: `${(confirmedCount / seatedPlayers.length) * 100}%` }}
                    />
                  </div>
                </>
              ) : (
                <>
                  <h3 className="text-xl md:text-2xl font-bold text-white mb-2">确认以上集合信息？</h3>
                  <p className="text-white/60 mb-6">
                    确认后会通知 DM 和其他小伙伴~ 临时有事记得提前说哦
                  </p>
                  <button
                    onClick={handleConfirm}
                    className="px-8 py-4 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold text-lg shadow-lg hover:shadow-emerald-500/30 hover:-translate-y-0.5 transition-all"
                  >
                    ✓ 我确认，准时到！
                  </button>
                </>
              )}
            </div>
          ) : (
            <div className="text-center text-white/60">
              <div className="text-4xl mb-2">🙈</div>
              <p>你不在这辆车上，先回大厅找车队吧~</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
