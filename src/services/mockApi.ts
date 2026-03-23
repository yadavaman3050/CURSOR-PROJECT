import type { AlertItem, MetricPoint, ScalingConfig, ServerInstance } from '../types';

const regions = ['us-east-1', 'eu-west-1', 'ap-south-1', 'us-west-2'];

const createMetricPoint = (offsetMinutes: number): MetricPoint => {
  const t = new Date(Date.now() - offsetMinutes * 60_000).toISOString();
  return {
    timestamp: t,
    cpu: 25 + Math.random() * 60,
    memory: 30 + Math.random() * 55,
    network: 1 + Math.random() * 8,
  };
};

const createServer = (index: number): ServerInstance => ({
  id: `srv-${(index + 1).toString().padStart(3, '0')}`,
  status: Math.random() > 0.2 ? 'active' : 'inactive',
  region: regions[index % regions.length],
  cpu: 10 + Math.random() * 85,
  memory: 10 + Math.random() * 85,
  network: 0.5 + Math.random() * 10,
});

const createAlert = (index: number): AlertItem => {
  const severities: AlertItem['severity'][] = ['info', 'warning', 'critical'];
  return {
    id: `alt-${index + 1}`,
    title: ['Scale Up Triggered', 'Memory Pressure', 'Node Recovery'][index % 3],
    severity: severities[index % 3],
    message: 'Automated monitor detected unusual load and created this event.',
    timestamp: new Date(Date.now() - index * 600_000).toISOString(),
    acknowledged: false,
  };
};

export const mockApi = {
  async getMetrics(): Promise<MetricPoint[]> {
    await new Promise((r) => setTimeout(r, 450));
    return Array.from({ length: 24 }, (_, i) => createMetricPoint(23 - i));
  },

  async getServers(): Promise<ServerInstance[]> {
    await new Promise((r) => setTimeout(r, 350));
    return Array.from({ length: 12 }, (_, i) => createServer(i));
  },

  async getAlerts(): Promise<AlertItem[]> {
    await new Promise((r) => setTimeout(r, 250));
    return Array.from({ length: 8 }, (_, i) => createAlert(i));
  },

  async getScaleConfig(): Promise<ScalingConfig> {
    await new Promise((r) => setTimeout(r, 200));
    return {
      mode: 'auto',
      autoScalingEnabled: true,
      cpuThreshold: 70,
      memoryThreshold: 78,
      minServers: 3,
      maxServers: 16,
    };
  },
};
