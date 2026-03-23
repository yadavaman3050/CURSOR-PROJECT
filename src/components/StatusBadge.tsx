import clsx from 'clsx';
import type { Health } from '../types';

interface Props {
  health: Health;
}

export const StatusBadge = ({ health }: Props) => (
  <span className={clsx('badge', `badge-${health}`)}>{health}</span>
);
