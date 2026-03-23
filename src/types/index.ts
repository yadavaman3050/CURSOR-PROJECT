export type Theme = 'dark' | 'light';
export type Health = 'healthy' | 'warning' | 'critical';
export type Severity = 'info' | 'warning' | 'critical';

export interface MetricPoint {
  timestamp: string;
  cpu: number;
  memory: number;
  network: number;
}

export interface ServerInstance {
  id: string;
  status: 'active' | 'inactive';
  region: string;
  cpu: number;
  memory: number;
  network: number;
}

export interface AlertItem {
  id: string;
  title: string;
  severity: Severity;
  message: string;
  timestamp: string;
  acknowledged: boolean;
}

export interface ScalingConfig {
  mode: 'auto' | 'manual';
  autoScalingEnabled: boolean;
  cpuThreshold: number;
  memoryThreshold: number;
  minServers: number;
  maxServers: number;
}
