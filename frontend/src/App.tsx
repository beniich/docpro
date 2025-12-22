import { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Sidebar } from './components/layout/Sidebar';
import { LoginPage } from './pages/Login';
import { AnalyticsDashboard } from './pages/Dashboard';
import { PatientsView } from './pages/Patients';
import { CalendarView } from './pages/Calendar';
import { MessagesView, MedicalRecordView, ProfileView, NotImplementedView } from './pages/Placeholders';
import { ROLES, type UserRole } from './constants/roles';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState<UserRole | null>(null);

  const handleLogin = (role: UserRole) => {
    setUserRole(role);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserRole(null);
  };

  if (!isAuthenticated) {
    // If not authenticated, force render Login page regardless of route
    // In a real app we might want to check the route and redirect to /login
    return <Routes>
      <Route path="*" element={<LoginPage onLogin={handleLogin} />} />
    </Routes>;
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <Sidebar
        userRole={userRole!}
        onLogout={handleLogout}
      />
      <main className="ml-64 p-8">
        <Routes>
          <Route path="/" element={userRole === ROLES.PATIENT ? <Navigate to="/appointments" /> : <AnalyticsDashboard />} />
          <Route path="/dashboard" element={<AnalyticsDashboard />} />
          <Route path="/analytics" element={<AnalyticsDashboard />} />
          <Route path="/patients" element={<PatientsView />} />
          <Route path="/calendar" element={<CalendarView />} />
          <Route path="/appointments" element={<CalendarView />} />
          <Route path="/messages" element={<MessagesView />} />
          <Route path="/medical-record" element={<MedicalRecordView />} />
          <Route path="/profile" element={<ProfileView />} />
          <Route path="*" element={<NotImplementedView />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
