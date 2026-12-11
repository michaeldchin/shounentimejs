import { Navigate, Route, Routes } from 'react-router-dom';
import Quotes from './pages/Quotes';
import Images from './pages/Images';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/quotes" replace />} />
      <Route path="/quotes" element={<Quotes />} />
      <Route path="/images" element={<Images />} />
      <Route path="*" element={<Navigate to="/quotes" replace />} />
    </Routes>
  );
}
