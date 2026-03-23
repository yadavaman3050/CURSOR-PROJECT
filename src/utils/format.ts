export const formatPct = (value: number): string => `${value.toFixed(1)}%`;

export const formatTraffic = (value: number): string => `${value.toFixed(1)} Gbps`;

export const formatCurrency = (value: number): string =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);

export const formatTime = (isoString: string): string =>
  new Date(isoString).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
