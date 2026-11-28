import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { AuthProvider } from './contexts/AuthContext';
import { ProblemsProvider } from './contexts/ProblemsContext';
import { LandingPage } from './features/landing/LandingPage';
import { DashboardLayout } from './features/dashboard/DashboardLayout';
import { MainDashboardView } from './features/dashboard/MainDashboardView';
import { ProblemsView } from './features/dashboard/ProblemsView';
import { StatsView } from './features/dashboard/StatsView';
import { SavedView } from './features/dashboard/SavedView';
import { HackathonView } from './features/dashboard/HackathonView';
import { Workspace } from './features/workspace/Workspace';
import { AdminProblemsPage } from './features/admin/AdminProblemsPage';
import { AuthPage } from './features/auth/AuthPage';
import { RequireAuth } from './components/auth/RequireAuth';

import './App.css';

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ProblemsProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/auth" element={<AuthPage />} />

            <Route element={<RequireAuth><DashboardLayout /></RequireAuth>}>
              <Route path="/dashboard" element={<MainDashboardView />} />
              <Route path="/problems" element={<ProblemsView />} />
              <Route path="/stats" element={<StatsView />} />
              <Route path="/saved" element={<SavedView />} />
              <Route path="/hackathon" element={<HackathonView />} />
            </Route>

            <Route path="/problem/:id" element={<RequireAuth><Workspace /></RequireAuth>} />
            <Route path="/admin" element={<RequireAuth><AdminProblemsPage /></RequireAuth>} />
          </Routes>
        </BrowserRouter>
        </ProblemsProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}