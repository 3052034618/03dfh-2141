import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { LobbyPage } from '@/pages/LobbyPage';
import { RoomPage } from '@/pages/RoomPage';
import { ChecklistPage } from '@/pages/ChecklistPage';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/lobby" replace />} />
        <Route path="/lobby" element={<LobbyPage />} />
        <Route path="/room/:id" element={<RoomPage />} />
        <Route path="/checklist/:id" element={<ChecklistPage />} />
        <Route path="*" element={<Navigate to="/lobby" replace />} />
      </Routes>
    </Router>
  );
}
