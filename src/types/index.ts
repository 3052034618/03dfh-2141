export type PersonaTag =
  | 'social_detective'
  | 'silent_reasoner'
  | 'emotional_cryer'
  | 'mechanic_worker'
  | 'comic_relief'
  | 'scaredy_cat';

export type ScriptType = 'horror' | 'emotion' | 'reasoning' | 'mechanic' | 'joy';

export type CarStatus = 'recruiting' | 'full' | 'confirmed';

export type ApplicationStatus = 'waiting' | 'seated' | 'rejected';

export interface Player {
  id: string;
  name: string;
  avatar: string;
  personaTag: PersonaTag;
  confirmed?: boolean;
}

export interface Question {
  id: string;
  text: string;
  options: string[];
}

export interface Seat {
  id: string;
  seatNumber: number;
  playerId: string | null;
}

export interface PlayerApplication {
  id: string;
  playerId: string;
  answers: string[];
  status: ApplicationStatus;
}

export interface Car {
  id: string;
  name: string;
  scriptName: string;
  scriptType: ScriptType;
  dmName: string;
  dmAvatar: string;
  totalSeats: number;
  startTime: string;
  location: string;
  fee: number;
  atmosphere: string;
  status: CarStatus;
  questions: Question[];
  seats: Seat[];
  applications: PlayerApplication[];
}

export interface PersonaInfo {
  tag: PersonaTag;
  name: string;
  emoji: string;
  description: string;
  color: string;
}

export interface ScriptTypeInfo {
  type: ScriptType;
  name: string;
  emoji: string;
  color: string;
}
