import { Cpu, MemoryStick, Network, Server } from 'lucide-react';
import { ChartPanel } from '../components/ChartPanel';
import { LoadingSkeleton } from '../components/LoadingSkeleton';
import { MetricCard } from '../components/MetricCard';
import { useAppStore } from '../store/useAppStore';
import { formatPct, formatTraffic } from '../utils/format';

export const DashboardPage = () => {
  const { loading, error, metrics, servers, timeRange, setTimeRange } = useAppStore((state) => state);

  if (loading) return <LoadingSkeleton />;
  if (error) return <div className="card error">{error}</div>;
  if (metrics.length === 0) return <div className="card">No metrics available.</div>;

  const latest = metrics[metrics.length - 1];
  const prev = metrics[Math.max(0, metrics.length - 2)];
  const activeInstances = servers.filter((s) => s.status === 'active').length;

  return (
    <div className="stack">
      <div className="page-head">
        <h2>Infrastructure Dashboard</h2>
        <div className="chips">
          {(['1h', '24h', '7d'] as const).map((range) => (
            <button
              key={range}
              type="button"
              className={`chip ${timeRange === range ? 'active' : ''}`}
              onClick={() => setTimeRange(range)}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      <div className="metrics-grid">
        <MetricCard
          title="CPU Usage"
          value={formatPct(latest.cpu)}
          delta={latest.cpu - prev.cpu}
          health={latest.cpu > 80 ? 'critical' : latest.cpu > 65 ? 'warning' : 'healthy'}
          icon={<Cpu size={18} />}
        />
        <MetricCard
          title="Memory Usage"
          value={formatPct(latest.memory)}
          delta={latest.memory - prev.memory}
          health={latest.memory > 82 ? 'critical' : latest.memory > 70 ? 'warning' : 'healthy'}
          icon={<MemoryStick size={18} />}
        />
        <MetricCard
          title="Network Traffic"
          value={formatTraffic(latest.network)}
          delta={latest.network - prev.network}
          health={latest.network > 7.5 ? 'warning' : 'healthy'}
          icon={<Network size={18} />}
        />
        <MetricCard
          title="Active Instances"
          value={`${activeInstances}`}
          delta={(activeInstances / Math.max(servers.length, 1)) * 100 - 50}
          health={activeInstances <= 2 ? 'critical' : activeInstances <= 4 ? 'warning' : 'healthy'}
          icon={<Server size={18} />}
        />
      </div>

      <ChartPanel data={metrics} />
    </div>
  );
};
