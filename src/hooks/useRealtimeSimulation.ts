import { useEffect } from 'react';
import { useAppStore } from '../store/useAppStore';

export const useRealtimeSimulation = () => {
  const tickRealtime = useAppStore((state) => state.tickRealtime);

  useEffect(() => {
    const id = window.setInterval(() => {
      tickRealtime();
    }, 2500);
    return () => window.clearInterval(id);
  }, [tickRealtime]);
};
