## 1. 架构设计

```mermaid
graph TD
    A["前端应用 (React 18)"] --> B["状态管理 (Zustand)"]
    A --> C["路由 (React Router v6)"]
    A --> D["样式 (Tailwind CSS 3)"]
    A --> E["拖拽 (HTML5 Drag & Drop API)"]
    B --> F["Mock数据层"]
    F --> G["车队数据"]
    F --> H["玩家数据"]
    F --> I["人设标签数据"]
```

## 2. 技术描述

- **前端**：React@18 + TypeScript + Vite + Tailwind CSS@3
- **状态管理**：Zustand（轻量级、简洁API，适合中小型应用）
- **路由**：React Router DOM@6
- **拖拽实现**：原生 HTML5 Drag & Drop API（无需额外依赖，性能好）
- **图标库**：lucide-react（符合设计规范要求）
- **数据层**：前端 Mock 数据（纯前端演示，无后端）
- **初始化工具**：vite-init（react-ts模板）

## 3. 路由定义

| 路由 | 页面组件 | 用途 |
|------|----------|------|
| / | 重定向到 /lobby | 默认入口 |
| /lobby | LobbyPage | 开车大厅 - 人设选择+车队列表 |
| /room/:id | RoomPage | 车队房间 - 答题+拖拽排座 |
| /checklist/:id | ChecklistPage | 集合清单 - 时间地点费用确认 |

## 4. 数据模型

### 4.1 数据模型定义

```mermaid
erDiagram
    CAR ||--o{ SEAT : contains
    CAR ||--o{ QUESTION : has
    CAR ||--o{ PLAYER_APPLICATION : receives
    PLAYER ||--o{ PLAYER_APPLICATION : submits
    PLAYER {
        string id
        string name
        string avatar
        string personaTag
    }
    CAR {
        string id
        string name
        string scriptName
        string scriptType
        string dmName
        string dmAvatar
        int totalSeats
        datetime startTime
        string location
        decimal fee
        string atmosphere
        string status
    }
    SEAT {
        string id
        string carId
        int seatNumber
        string playerId nullable
    }
    QUESTION {
        string id
        string carId
        string text
        string[] options
    }
    PLAYER_APPLICATION {
        string id
        string carId
        string playerId
        string[] answers
        string status
    }
```

### 4.2 核心TypeScript类型定义

```typescript
// 人设标签
type PersonaTag = 'social_detective' | 'silent_reasoner' | 'emotional_cryer' | 'mechanic_worker' | 'comic_relief' | 'scaredy_cat';

interface Player {
  id: string;
  name: string;
  avatar: string;
  personaTag: PersonaTag;
}

interface Car {
  id: string;
  name: string;
  scriptName: string;
  scriptType: 'horror' | 'emotion' | 'reasoning' | 'mechanic' | 'joy';
  dmName: string;
  dmAvatar: string;
  totalSeats: number;
  startTime: string;
  location: string;
  fee: number;
  atmosphere: string;
  status: 'recruiting' | 'full' | 'confirmed';
  questions: Question[];
  seats: Seat[];
  applications: PlayerApplication[];
}

interface Seat {
  id: string;
  seatNumber: number;
  playerId: string | null;
}

interface Question {
  id: string;
  text: string;
  options: string[];
}

interface PlayerApplication {
  id: string;
  playerId: string;
  answers: string[];
  status: 'waiting' | 'seated' | 'rejected';
}

interface AppState {
  currentPlayer: Player | null;
  selectedPersona: PersonaTag | null;
  cars: Car[];
  setSelectedPersona: (tag: PersonaTag) => void;
  applyToCar: (carId: string, answers: string[]) => void;
  seatPlayer: (carId: string, seatId: string, playerId: string) => void;
  unseatPlayer: (carId: string, seatId: string) => void;
  confirmAttendance: (carId: string, playerId: string) => void;
}
```

## 5. 项目结构

```
src/
├── components/          # 可复用组件
│   ├── CarCard.tsx         # 车队卡片（大厅用）
│   ├── PersonaSelector.tsx # 人设标签选择器
│   ├── SeatCircle.tsx      # 圆形座位组件
│   ├── WaitingPlayer.tsx   # 等待区玩家卡片
│   ├── AnswerModal.tsx     # 答题弹窗
│   ├── PlayerAvatar.tsx    # 玩家头像组件
│   └── ChecklistItem.tsx   # 清单项组件
├── pages/               # 页面组件
│   ├── LobbyPage.tsx       # 开车大厅
│   ├── RoomPage.tsx        # 车队房间
│   └── ChecklistPage.tsx   # 集合清单
├── store/               # 状态管理
│   └── useGameStore.ts     # Zustand store
├── data/                # Mock数据
│   └── mockData.ts         # 车队、玩家等模拟数据
├── types/               # 类型定义
│   └── index.ts            # 核心类型
├── utils/               # 工具函数
│   └── persona.ts          # 人设标签相关工具
├── App.tsx              # 根组件
├── main.tsx             # 入口文件
└── index.css            # 全局样式
```

## 6. 拖拽实现方案

- 使用原生 HTML5 Drag and Drop API
- 被拖拽元素：WaitingPlayer 组件（设置 draggable=true）
- 放置目标：SeatCircle 组件
- 拖拽状态：通过 CSS class 高亮目标区域
- 移动端降级：点击选择玩家，再点击座位进行分配
