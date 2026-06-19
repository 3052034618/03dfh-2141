import { create } from 'zustand';
import type { Car, PersonaTag, Player } from '@/types';
import { MOCK_CARS, MOCK_PLAYERS } from '@/data/mockData';

interface GameState {
  cars: Car[];
  players: Player[];
  currentPlayer: Player | null;
  selectedPersona: PersonaTag | null;
  setSelectedPersona: (tag: PersonaTag) => void;
  getCar: (id: string) => Car | undefined;
  applyToCar: (carId: string, answers: string[]) => void;
  seatPlayer: (carId: string, seatId: string, playerId: string) => void;
  unseatPlayer: (carId: string, seatId: string) => void;
  confirmAttendance: (carId: string, playerId: string) => void;
  getSeatedPlayers: (carId: string) => (Player | null)[];
  getWaitingPlayers: (carId: string) => { player: Player; answers: string[] }[];
  getPlayerById: (id: string) => Player | undefined;
}

const CURRENT_PLAYER_ID = 'p_current';

const makeCurrentPlayer = (tag: PersonaTag | null): Player | null => {
  if (!tag) return null;
  return {
    id: CURRENT_PLAYER_ID,
    name: '我',
    avatar: '🙂',
    personaTag: tag,
    confirmed: false,
  };
};

export const useGameStore = create<GameState>((set, get) => ({
  cars: MOCK_CARS,
  players: MOCK_PLAYERS,
  currentPlayer: null,
  selectedPersona: null,

  setSelectedPersona: (tag) => {
    set({
      selectedPersona: tag,
      currentPlayer: makeCurrentPlayer(tag),
    });
  },

  getCar: (id) => get().cars.find((c) => c.id === id),

  applyToCar: (carId, answers) => {
    const { currentPlayer } = get();
    if (!currentPlayer) return;

    set((state) => ({
      cars: state.cars.map((car) =>
        car.id === carId
          ? {
              ...car,
              applications: [
                ...car.applications,
                {
                  id: `a_${Date.now()}`,
                  playerId: currentPlayer.id,
                  answers,
                  status: 'waiting',
                },
              ],
            }
          : car,
      ),
      players: state.players.some((p) => p.id === currentPlayer.id)
        ? state.players
        : [...state.players, currentPlayer],
    }));
  },

  seatPlayer: (carId, seatId, playerId) => {
    set((state) => ({
      cars: state.cars.map((car) => {
        if (car.id !== carId) return car;
        const prevSeat = car.seats.find((s) => s.playerId === playerId);
        return {
          ...car,
          seats: car.seats.map((seat) => {
            if (seat.id === seatId) return { ...seat, playerId };
            if (prevSeat && seat.id === prevSeat.id) return { ...seat, playerId: null };
            return seat;
          }),
          applications: car.applications.map((app) =>
            app.playerId === playerId ? { ...app, status: 'seated' } : app,
          ),
        };
      }),
    }));
  },

  unseatPlayer: (carId, seatId) => {
    set((state) => ({
      cars: state.cars.map((car) => {
        if (car.id !== carId) return car;
        const seat = car.seats.find((s) => s.id === seatId);
        const playerId = seat?.playerId;
        return {
          ...car,
          seats: car.seats.map((s) => (s.id === seatId ? { ...s, playerId: null } : s)),
          applications: car.applications.map((app) =>
            app.playerId === playerId ? { ...app, status: 'waiting' } : app,
          ),
        };
      }),
    }));
  },

  confirmAttendance: (carId, playerId) => {
    set((state) => ({
      players: state.players.map((p) =>
        p.id === playerId ? { ...p, confirmed: true } : p,
      ),
      currentPlayer:
        state.currentPlayer?.id === playerId
          ? { ...state.currentPlayer, confirmed: true }
          : state.currentPlayer,
      cars: state.cars.map((car) => {
        if (car.id !== carId) return car;
        const allSeated = car.seats.every((s) => s.playerId !== null);
        if (!allSeated) return car;
        const seatedIds = car.seats.map((s) => s.playerId!).filter(Boolean);
        const allConfirmed = seatedIds.every((id) => {
          const player = state.players.find((p) => p.id === id);
          return player?.confirmed || id === playerId;
        });
        return { ...car, status: allConfirmed ? 'confirmed' : car.status };
      }),
    }));
  },

  getSeatedPlayers: (carId) => {
    const car = get().getCar(carId);
    if (!car) return [];
    return car.seats.map((s) =>
      s.playerId ? get().players.find((p) => p.id === s.playerId) ?? null : null,
    );
  },

  getWaitingPlayers: (carId) => {
    const car = get().getCar(carId);
    if (!car) return [];
    return car.applications
      .filter((a) => a.status === 'waiting')
      .map((a) => ({
        player: get().players.find((p) => p.id === a.playerId)!,
        answers: a.answers,
      }))
      .filter((x) => x.player);
  },

  getPlayerById: (id) => get().players.find((p) => p.id === id),
}));
