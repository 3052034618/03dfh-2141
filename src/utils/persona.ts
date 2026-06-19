import type { PersonaInfo, PersonaTag, ScriptType, ScriptTypeInfo } from '@/types';

export const PERSONAS: PersonaInfo[] = [
  {
    tag: 'social_detective',
    name: '社牛侦探',
    emoji: '🕵️',
    description: '全场气氛担当，推理不忘带节奏',
    color: 'from-amber-400 to-orange-500',
  },
  {
    tag: 'silent_reasoner',
    name: '沉默推理位',
    emoji: '🧠',
    description: '话少逻辑猛，关键一击破局',
    color: 'from-indigo-400 to-purple-500',
  },
  {
    tag: 'emotional_cryer',
    name: '哭包情感位',
    emoji: '😭',
    description: '水龙头体质，沉浸天花板',
    color: 'from-pink-400 to-rose-500',
  },
  {
    tag: 'mechanic_worker',
    name: '机制打工人',
    emoji: '⚙️',
    description: '算牌算到秃头，阵营战无冕之王',
    color: 'from-cyan-400 to-blue-500',
  },
  {
    tag: 'comic_relief',
    name: '欢乐喜剧人',
    emoji: '🎭',
    description: '行走的梗王，硬核本也能玩成欢乐本',
    color: 'from-lime-400 to-green-500',
  },
  {
    tag: 'scaredy_cat',
    name: '胆小又爱玩',
    emoji: '👻',
    description: '恐怖本必叫，但每次都要上车',
    color: 'from-violet-400 to-fuchsia-500',
  },
];

export const SCRIPT_TYPES: ScriptTypeInfo[] = [
  { type: 'horror', name: '恐怖本', emoji: '💀', color: 'bg-red-500/20 text-red-300 border-red-500/40' },
  { type: 'emotion', name: '情感本', emoji: '💕', color: 'bg-pink-500/20 text-pink-300 border-pink-500/40' },
  { type: 'reasoning', name: '推理本', emoji: '🔍', color: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40' },
  { type: 'mechanic', name: '机制本', emoji: '🎲', color: 'bg-amber-500/20 text-amber-300 border-amber-500/40' },
  { type: 'joy', name: '欢乐本', emoji: '🎉', color: 'bg-lime-500/20 text-lime-300 border-lime-500/40' },
];

export const getPersona = (tag: PersonaTag): PersonaInfo => {
  return PERSONAS.find((p) => p.tag === tag) ?? PERSONAS[0];
};

export const getScriptType = (type: ScriptType): ScriptTypeInfo => {
  return SCRIPT_TYPES.find((s) => s.type === type) ?? SCRIPT_TYPES[2];
};
