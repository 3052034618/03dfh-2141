import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Clock, MapPin, UserCircle2, PartyPopper } from 'lucide-react';
import { useGameStore } from '@/store/useGameStore';
import { getScriptType } from '@/utils/persona';
import { SeatCircle } from '@/components/SeatCircle';
import { WaitingPlayer } from '@/components/WaitingPlayer';
import { AnswerModal } from '@/components/AnswerModal';

export function RoomPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const getCar = useGameStore((s) => s.getCar);
  const getSeatedPlayers = useGameStore((s) => s.getSeatedPlayers);
  const getWaitingPlayers = useGameStore((s) => s.getWaitingPlayers);
  const applyToCar = useGameStore((s) => s.applyToCar);
  const seatPlayer = useGameStore((s) => s.seatPlayer);
  const unseatPlayer = useGameStore((s) => s.unseatPlayer);
  const currentPlayer = useGameStore((s) => s.currentPlayer);

  const [showModal, setShowModal] = useState(false);
  const [selectedPlayerId, setSelectedPlayerId] = useState<string | null>(null);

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
  const seatedPlayers = getSeatedPlayers(car.id);
  const waitingPlayers = getWaitingPlayers(car.id);
  const filledCount = car.seats.filter((s) => s.playerId).length;
  const isFull = filledCount === car.totalSeats;

  const alreadyApplied = car.applications.some((a) => a.playerId === currentPlayer?.id);

  const handleSubmitAnswers = (answers: string[]) => {
    applyToCar(car.id, answers);
    setShowModal(false);
  };

  const handleDrop = (seatId: string, playerId: string) => {
    seatPlayer(car.id, seatId, playerId);
    setSelectedPlayerId(null);
  };

  const handleSeatClick = (seatId: string) => {
    const seat = car.seats.find((s) => s.id === seatId);
    if (!seat) return;
    if (seat.playerId) {
      unseatPlayer(car.id, seatId);
    } else if (selectedPlayerId) {
      seatPlayer(car.id, seatId, selectedPlayerId);
      setSelectedPlayerId(null);
    }
  };

  const handleWaitingClick = (playerId: string) => {
    setSelectedPlayerId(selectedPlayerId === playerId ? null : playerId);
  };

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <button
          onClick={() => navigate('/lobby')}
          className="inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors mb-6"
        >
          <ArrowLeft size={18} />
          返回大厅
        </button>

        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-white/10 to-white/5 border border-white/10 backdrop-blur-sm mb-6">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-amber-500" />
          <div className="p-5 md:p-8">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <h1 className="text-2xl md:text-4xl font-bold text-white">🚗 {car.name}</h1>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium border ${scriptType.color}`}>
                    {scriptType.emoji} {scriptType.name}
                  </span>
                </div>
                <div className="text-xl text-pink-300 font-medium mb-3">{car.scriptName}</div>
                <div className="text-amber-300/90 mb-4">{car.atmosphere}</div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-white/70 text-sm">
                  <div className="flex items-center gap-2">
                    <Clock size={16} className="text-pink-400" />
                    {car.startTime}
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={16} className="text-purple-400" />
                    {car.location}
                  </div>
                  <div className="flex items-center gap-2">
                    <UserCircle2 size={16} className="text-amber-400" />
                    {car.dmAvatar} {car.dmName} · ¥{car.fee}/人
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-end gap-3">
                <div className="text-right">
                  <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-pink-400 to-amber-400 bg-clip-text text-transparent">
                    {filledCount}
                    <span className="text-white/40 text-xl"> / {car.totalSeats}</span>
                  </div>
                  <div className="text-xs text-white/50 mt-1">
                    {isFull ? '已坐满' : `还差 ${car.totalSeats - filledCount} 人`}
                  </div>
                </div>
                {isFull ? (
                  <button
                    onClick={() => navigate(`/checklist/${car.id}`)}
                    className="px-6 py-3 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold shadow-lg hover:shadow-emerald-500/30 hover:-translate-y-0.5 transition-all inline-flex items-center gap-2"
                  >
                    <PartyPopper size={18} />
                    满员！去集合清单
                  </button>
                ) : !alreadyApplied && currentPlayer ? (
                  <button
                    onClick={() => setShowModal(true)}
                    className="px-6 py-3 rounded-full bg-gradient-to-r from-pink-500 to-orange-500 text-white font-bold shadow-lg hover:shadow-pink-500/30 hover:-translate-y-0.5 transition-all"
                  >
                    🎟️ 我要上车
                  </button>
                ) : alreadyApplied ? (
                  <span className="px-6 py-3 rounded-full bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30">
                    ✓ 已申请，等DM排座
                  </span>
                ) : (
                  <span className="px-6 py-3 rounded-full bg-white/10 text-white/50 text-sm">
                    先回大厅选人设标签
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-3xl bg-white/5 border border-white/10 p-5 md:p-8 mb-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-white">🎭 圆桌座位</h2>
            <span className="text-xs text-white/50">
              DM模式：拖动等待区玩家到座位 · 点击座位可移除
            </span>
          </div>
          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            {car.seats.map((seat, i) => (
              <SeatCircle
                key={seat.id}
                seat={seat}
                player={seatedPlayers[i]}
                onDrop={handleDrop}
                onClickSeat={handleSeatClick}
                selectedPlayerId={selectedPlayerId}
              />
            ))}
          </div>
        </div>

        <div className="rounded-3xl bg-white/5 border border-white/10 p-5 md:p-8">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xl font-bold text-white">⏳ 等待上车</h2>
            <span className="text-xs text-white/50">
              {waitingPlayers.length} 人正在等待DM审核
            </span>
          </div>
          {waitingPlayers.length > 0 ? (
            <div className="flex gap-4 overflow-x-auto pb-2 -mx-2 px-2">
              {waitingPlayers.map(({ player, answers }) => (
                <WaitingPlayer
                  key={player.id}
                  player={player}
                  answers={answers}
                  onClick={handleWaitingClick}
                  isSelected={selectedPlayerId === player.id}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-10 text-white/40">
              <div className="text-4xl mb-2">🙋</div>
              <p>暂时没有人等待上车</p>
            </div>
          )}
        </div>
      </div>

      <AnswerModal
        open={showModal}
        questions={car.questions}
        carName={car.name}
        onClose={() => setShowModal(false)}
        onSubmit={handleSubmitAnswers}
      />
    </div>
  );
}
