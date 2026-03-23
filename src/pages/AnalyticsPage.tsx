import { ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid, ComposedChart, Line, Area } from 'recharts';
import { useAppStore } from '../store/useAppStore';
import { formatCurrency, formatTime } from '../utils/format';

export const AnalyticsPage = () => {
  const metrics = useAppStore((state) => state.metrics);
  const data = metrics.map((metric) => ({
    ...metric,
    cost: 400 + metric.cpu * 4 + metric.memory * 2,
    predictedNeed: metric.cpu * 0.5 + metric.memory * 0.45,
  }));

  return (
    <div className="stack">
      <h2>Historical Analytics</h2>
      <article className="card chart-card">
        <h3>Cost vs Usage and Predicted Demand</h3>
        <ResponsiveContainer width="100%" height={320}>
          <ComposedChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="timestamp" tickFormatter={formatTime} stroke="var(--muted)" />
            <YAxis yAxisId="left" stroke="var(--muted)" />
            <YAxis yAxisId="right" orientation="right" stroke="var(--muted)" />
            <Tooltip formatter={(value, key) => (key === 'cost' ? formatCurrency(Number(value)) : value)} />
            <Area yAxisId="left" type="monotone" dataKey="predictedNeed" fill="var(--blue-soft)" stroke="var(--blue)" />
            <Line yAxisId="left" type="monotone" dataKey="cpu" stroke="var(--cyan)" strokeWidth={2} dot={false} />
            <Line yAxisId="right" type="monotone" dataKey="cost" stroke="var(--warning)" strokeWidth={2} dot={false} />
          </ComposedChart>
        </ResponsiveContainer>
      </article>
    </div>
  );
};
