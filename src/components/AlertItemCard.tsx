import type { AlertItem } from '../types';
import { formatTime } from '../utils/format';

interface Props {
  alert: AlertItem;
  onAck: (id: string) => void;
  onDismiss: (id: string) => void;
}

export const AlertItemCard = ({ alert, onAck, onDismiss }: Props) => (
  <article className={`card alert-card ${alert.severity}`}>
    <div>
      <p className="muted">{formatTime(alert.timestamp)}</p>
      <h4>{alert.title}</h4>
      <p>{alert.message}</p>
    </div>
    <div className="alert-actions">
      <span className={`severity severity-${alert.severity}`}>{alert.severity}</span>
      <button className="btn btn-ghost" type="button" onClick={() => onAck(alert.id)} disabled={alert.acknowledged}>
        {alert.acknowledged ? 'Acknowledged' : 'Acknowledge'}
      </button>
      <button className="btn btn-danger" type="button" onClick={() => onDismiss(alert.id)}>
        Dismiss
      </button>
    </div>
  </article>
);
