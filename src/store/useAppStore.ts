import { create } from 'zustand';
import { mockApi } from '../services/mockApi';
import type { AlertItem, MetricPoint, ScalingConfig, ServerInstance, Theme } from '../types';

interface AppState {
  loading: boolean;
  error: string | null;
  theme: Theme;
  metrics: MetricPoint[];
  servers: ServerInstance[];
  alerts: AlertItem[];
  scaling: ScalingConfig | null;
  timeRange: '1h' | '24h' | '7d';
  init: () => Promise<void>;
  setTheme: (theme: Theme) => void;
  setTimeRange: (range: AppState['timeRange']) => void;
  updateScaling: (scaling: ScalingConfig) => void;
  acknowledgeAlert: (id: string) => void;
  dismissAlert: (id: string) => void;
  tickRealtime: () => void;
}

const preferredTheme = (): Theme => {
  if (typeof window === 'undefined') return 'dark';
  const stored = window.localStorage.getItem('ops_theme');
  if (stored === 'dark' || stored === 'light') return stored;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

const boundPercent = (v: number): number => Math.min(99, Math.max(3, v));

export const useAppStore = create<AppState>((set) => ({
  loading: true,
  error: null,
  theme: preferredTheme(),
  metrics: [],
  servers: [],
  alerts: [],
  scaling: null,
  timeRange: '24h',

  init: async () => {
    try {
      set({ loading: true, error: null });
      const [metrics, servers, alerts, scaling] = await Promise.all([
        mockApi.getMetrics(),
        mockApi.getServers(),
        mockApi.getAlerts(),
        mockApi.getScaleConfig(),
      ]);
      set({ metrics, servers, alerts, scaling, loading: false });
    } catch {
      set({ error: 'Unable to load infrastructure data.', loading: false });
    }
  },

  setTheme: (theme) => {
    window.localStorage.setItem('ops_theme', theme);
    set({ theme });
  },
  setTimeRange: (range) => set({ timeRange: range }),
  updateScaling: (scaling) => set({ scaling }),
  acknowledgeAlert: (id) =>
    set((state) => ({
      alerts: state.alerts.map((alert) => (alert.id === id ? { ...alert, acknowledged: true } : alert)),
    })),
  dismissAlert: (id) => set((state) => ({ alerts: state.alerts.filter((alert) => alert.id !== id) })),

  tickRealtime: () =>
    set((state) => {
      if (state.metrics.length === 0) return state;
      const nextMetric: MetricPoint = {
        timestamp: new Date().toISOString(),
        cpu: boundPercent(state.metrics[state.metrics.length - 1].cpu + (Math.random() - 0.5) * 10),
        memory: boundPercent(state.metrics[state.metrics.length - 1].memory + (Math.random() - 0.5) * 8),
        network: Math.max(0.2, state.metrics[state.metrics.length - 1].network + (Math.random() - 0.5) * 1.4),
      };

      const nextServers = state.servers.map((server) => ({
        ...server,
        cpu: boundPercent(server.cpu + (Math.random() - 0.5) * 7),
        memory: boundPercent(server.memory + (Math.random() - 0.5) * 7),
        network: Math.max(0.1, server.network + (Math.random() - 0.5) * 0.6),
      }));

      return {
        metrics: [...state.metrics.slice(-47), nextMetric],
        servers: nextServers,
      };
    }),
}));
