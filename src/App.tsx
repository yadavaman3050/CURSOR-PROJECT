import { Navigate, Route, Routes } from 'react-router-dom';
import { Activity, BarChart3, Bell, Cpu, LogIn, Server } from 'lucide-react';
import { useEffect } from 'react';
import { DashboardPage } from './pages/DashboardPage';
import { ScalingPage } from './pages/ScalingPage';
import { ServersPage } from './pages/ServersPage';
import { AlertsPage } from './pages/AlertsPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { AuthPage } from './pages/AuthPage';
import { Layout } from './components/Layout';
import { useAppStore } from './store/useAppStore';
import { useRealtimeSimulation } from './hooks/useRealtimeSimulation';

const navItems = [
  { label: 'Dashboard', path: '/dashboard', icon: Activity },
  { label: 'Scaling Control', path: '/scaling', icon: Cpu },
  { label: 'Instances', path: '/servers', icon: Server },
  { label: 'Alerts', path: '/alerts', icon: Bell },
  { label: 'Analytics', path: '/analytics', icon: BarChart3 },
  { label: 'Auth', path: '/auth', icon: LogIn },
];

function App() {
  const init = useAppStore((state) => state.init);
  const theme = useAppStore((state) => state.theme);
  useRealtimeSimulation();

  useEffect(() => {
    init();
  }, [init]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <Routes>
      <Route element={<Layout navItems={navItems} />}>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/scaling" element={<ScalingPage />} />
        <Route path="/servers" element={<ServersPage />} />
        <Route path="/alerts" element={<AlertsPage />} />
        <Route path="/analytics" element={<AnalyticsPage />} />
        <Route path="/auth" element={<AuthPage />} />
      </Route>
    </Routes>
  );
}

export default App;
