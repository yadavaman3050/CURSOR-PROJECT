import { AlertItemCard } from '../components/AlertItemCard';
import { useAppStore } from '../store/useAppStore';

export const AlertsPage = () => {
  const alerts = useAppStore((state) => state.alerts);
  const acknowledgeAlert = useAppStore((state) => state.acknowledgeAlert);
  const dismissAlert = useAppStore((state) => state.dismissAlert);

  return (
    <div className="stack">
      <h2>Alerts & Notifications</h2>
      {alerts.length === 0 ? (
        <div className="card">No active alerts. Systems are stable.</div>
      ) : (
        alerts.map((alert) => (
          <AlertItemCard key={alert.id} alert={alert} onAck={acknowledgeAlert} onDismiss={dismissAlert} />
        ))
      )}
    </div>
  );
};
