import { Navigate, Route, Routes } from 'react-router-dom';
import { useTutorialAppClient } from './context/TutorialAppContext';
import Marketing from './pages/Marketing';
import Admin from './pages/Admin';
import Tutorial from './pages/Tutorial';

function App() {
  const isAppTutorialClient = useTutorialAppClient();

  if (isAppTutorialClient) {
    return (
      <Routes>
        <Route path="/tutorial/*" element={<Tutorial />} />
        <Route path="*" element={<Navigate to="/tutorial" replace />} />
      </Routes>
    );
  }

  return (
    <Routes>
      <Route path="/" element={<Marketing />} />
      <Route path="/admin/*" element={<Admin />} />
      <Route path="/tutorial/*" element={<Tutorial />} />
    </Routes>
  );
}

export default App;
