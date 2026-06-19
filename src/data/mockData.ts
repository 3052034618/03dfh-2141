import type { Car, Player } from '@/types';

export const MOCK_PLAYERS: Player[] = [
  { id: 'p1', name: '阿橘不熬夜', avatar: '🐱', personaTag: 'social_detective' },
  { id: 'p2', name: '夜行的喵', avatar: '🦊', personaTag: 'silent_reasoner' },
  { id: 'p3', name: '海盐芝士', avatar: '🐻', personaTag: 'emotional_cryer' },
  { id: 'p4', name: '算盘侠', avatar: '🐼', personaTag: 'mechanic_worker' },
  { id: 'p5', name: '梗王之王', avatar: '🐸', personaTag: 'comic_relief' },
  { id: 'p6', name: '抱抱奶糖', avatar: '🐰', personaTag: 'scaredy_cat' },
  { id: 'p7', name: '零度可乐', avatar: '🐨', personaTag: 'silent_reasoner' },
  { id: 'p8', name: '荔枝冰沙', avatar: '🦝', personaTag: 'emotional_cryer' },
];

const makeSeats = (n: number, filled: number) =>
  Array.from({ length: n }, (_, i) => ({
    id: `s${i + 1}`,
    seatNumber: i + 1,
    playerId: i < filled ? MOCK_PLAYERS[i].id : null,
  }));

export const MOCK_CARS: Car[] = [
  {
    id: 'car1',
    name: '午夜玫瑰列车',
    scriptName: '《玫瑰少年》',
    scriptType: 'emotion',
    dmName: 'DM 小夜',
    dmAvatar: '🌙',
    totalSeats: 6,
    startTime: '2026-06-22 19:30',
    location: '静安区·迷雾剧社（南京西路店）',
    fee: 168,
    atmosphere: '✨ 沉浸哭哭车 · 纸巾管够',
    status: 'recruiting',
    questions: [
      { id: 'q1', text: '能否接受复盘到深夜12点以后？', options: ['完全没问题', '12点前得走', '看情况'] },
      { id: 'q2', text: '是否介意反串男性/女性角色？', options: ['完全不介意', '尽量不反串', '必须本色'] },
    ],
    seats: makeSeats(6, 2),
    applications: [
      { id: 'a1', playerId: 'p3', answers: ['完全没问题', '完全不介意'], status: 'waiting' },
      { id: 'a2', playerId: 'p8', answers: ['12点前得走', '尽量不反串'], status: 'waiting' },
    ],
  },
  {
    id: 'car2',
    name: '硬核烧脑敢死队',
    scriptName: '《七个密室》',
    scriptType: 'reasoning',
    dmName: 'DM 卷卷',
    dmAvatar: '📚',
    totalSeats: 6,
    startTime: '2026-06-23 14:00',
    location: '徐汇区·贝克街推理馆',
    fee: 198,
    atmosphere: '🧠 纯硬核 · 无感情 · 推土机集结',
    status: 'recruiting',
    questions: [
      { id: 'q1', text: '是否玩过5个以上硬核本？', options: ['老炮了', '玩过几个', '萌新但敢冲'] },
      { id: 'q2', text: '能接受6小时+的超长时长吗？', options: ['8小时都OK', '6小时差不多', '太长会宕机'] },
    ],
    seats: makeSeats(6, 3),
    applications: [
      { id: 'a1', playerId: 'p2', answers: ['老炮了', '8小时都OK'], status: 'waiting' },
      { id: 'a2', playerId: 'p7', answers: ['玩过几个', '6小时差不多'], status: 'waiting' },
    ],
  },
  {
    id: 'car3',
    name: '鬼屋探险尖叫团',
    scriptName: '《第二十二条校规》',
    scriptType: 'horror',
    dmName: 'DM 阿飘',
    dmAvatar: '👻',
    totalSeats: 7,
    startTime: '2026-06-24 20:00',
    location: '黄浦区·夜行者实景恐怖馆',
    fee: 228,
    atmosphere: '😱 真NPC追逐 · 胆小勿入',
    status: 'recruiting',
    questions: [
      { id: 'q1', text: '是否介意恐怖演绎（贴脸/肢体接触）？', options: ['越吓人越好', '轻微可以接受', '完全不能接受'] },
      { id: 'q2', text: '会不会中途跳车/叫停？', options: ['铁血坦克绝不叫', '实在不行会喊停', '我就是来叫的'] },
    ],
    seats: makeSeats(7, 4),
    applications: [
      { id: 'a1', playerId: 'p6', answers: ['轻微可以接受', '实在不行会喊停'], status: 'waiting' },
    ],
  },
  {
    id: 'car4',
    name: '欢乐沙雕大乱斗',
    scriptName: '《搞钱》',
    scriptType: 'joy',
    dmName: 'DM 乐呵',
    dmAvatar: '🎪',
    totalSeats: 8,
    startTime: '2026-06-25 19:00',
    location: '浦东新区·快乐星球剧乐部',
    fee: 158,
    atmosphere: '🎲 机制阵营 · 骗就完事了',
    status: 'recruiting',
    questions: [
      { id: 'q1', text: '是否能接受被骗/被背刺？', options: ['骗回去就完了', '小骗怡情', '容易玻璃心'] },
      { id: 'q2', text: '愿意当"骗子"还是"老实人"？', options: ['我是全场最会骗的', '看发挥', '我铁老实人'] },
    ],
    seats: makeSeats(8, 3),
    applications: [
      { id: 'a1', playerId: 'p5', answers: ['骗回去就完了', '我是全场最会骗的'], status: 'waiting' },
      { id: 'a2', playerId: 'p1', answers: ['小骗怡情', '看发挥'], status: 'waiting' },
      { id: 'a3', playerId: 'p4', answers: ['骗回去就完了', '我是全场最会骗的'], status: 'waiting' },
    ],
  },
];
