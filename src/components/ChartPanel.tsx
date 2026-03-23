import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { MetricPoint } from '../types';
import { formatTime } from '../utils/format';

interface Props {
  data: MetricPoint[];
}

export const ChartPanel = ({ data }: Props) => (
  <div className="chart-grid">
    <article className="card chart-card">
      <h3>CPU & Memory Trend</h3>
      <ResponsiveContainer width="100%" height={260}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
          <XAxis dataKey="timestamp" tickFormatter={formatTime} stroke="var(--muted)" />
          <YAxis stroke="var(--muted)" />
          <Tooltip labelFormatter={(label) => formatTime(String(label))} />
          <Legend />
          <Line type="monotone" dataKey="cpu" stroke="var(--cyan)" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="memory" stroke="var(--blue)" strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </article>

    <article className="card chart-card">
      <h3>Network Traffic</h3>
      <ResponsiveContainer width="100%" height={260}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="netGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--cyan)" stopOpacity={0.8} />
              <stop offset="95%" stopColor="var(--cyan)" stopOpacity={0.15} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
          <XAxis dataKey="timestamp" tickFormatter={formatTime} stroke="var(--muted)" />
          <YAxis stroke="var(--muted)" />
          <Tooltip labelFormatter={(label) => formatTime(String(label))} />
          <Area type="monotone" dataKey="network" stroke="var(--cyan)" fill="url(#netGradient)" />
        </AreaChart>
      </ResponsiveContainer>
    </article>

    <article className="card chart-card">
      <h3>Load Mix</h3>
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={data.slice(-8)}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
          <XAxis dataKey="timestamp" tickFormatter={formatTime} stroke="var(--muted)" />
          <YAxis stroke="var(--muted)" />
          <Tooltip labelFormatter={(label) => formatTime(String(label))} />
          <Legend />
          <Bar dataKey="cpu" fill="var(--blue)" radius={[6, 6, 0, 0]} />
          <Bar dataKey="memory" fill="var(--cyan)" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </article>
  </div>
);
