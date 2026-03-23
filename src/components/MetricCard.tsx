import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import clsx from 'clsx';
import type { ReactNode } from 'react';
import { StatusBadge } from './StatusBadge';
import type { Health } from '../types';

interface Props {
  title: string;
  value: string;
  delta: number;
  health: Health;
  icon: ReactNode;
}

export const MetricCard = ({ title, value, delta, health, icon }: Props) => (
  <article className="card metric-card">
    <div>
      <p className="muted">{title}</p>
      <h3>{value}</h3>
      <div className={clsx('delta', delta >= 0 ? 'up' : 'down')}>
        {delta >= 0 ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
        {Math.abs(delta).toFixed(1)}%
      </div>
    </div>
    <div className="metric-side">
      <span className="metric-icon">{icon}</span>
      <StatusBadge health={health} />
    </div>
  </article>
);
