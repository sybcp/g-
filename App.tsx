import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { useState, createContext, useContext } from 'react';
import Login from '@/pages/Login';
import Home from '@/pages/Home';
import Apps from '@/pages/Apps';
import Profile from '@/pages/Profile';
import CourseSchedule from '@/pages/CourseSchedule';
import GradeQuery from '@/pages/GradeQuery';
import CampusCard from '@/pages/CampusCard';
import BottomNav from '@/components/BottomNav';

interface AppContextType {
  goBack: () => void;
}

const AppContext = createContext<AppContextType>({
  goBack: () => {},
});

export const useAppContext = () => useContext(AppContext);

function MainApp() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
  };

  const goBack = () => {
    navigate(-1);
  };

  if (!isLoggedIn) {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <AppContext.Provider value={{ goBack }}>
      <div className="min-h-screen bg-gray-50">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/apps" element={<Apps />} />
          <Route path="/profile" element={<Profile onLogout={() => setIsLoggedIn(false)} />} />
          <Route path="/course-schedule" element={<CourseSchedule />} />
          <Route path="/grade-query" element={<GradeQuery />} />
          <Route path="/campus-card" element={<CampusCard />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <BottomNav />
      </div>
    </AppContext.Provider>
  );
}

export default function App() {
  return (
    <Router>
      <MainApp />
    </Router>
  );
}
