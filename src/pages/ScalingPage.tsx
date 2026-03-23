import { useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import { useAppStore } from '../store/useAppStore';

export const ScalingPage = () => {
  const scaling = useAppStore((state) => state.scaling);
  const updateScaling = useAppStore((state) => state.updateScaling);
  const [saved, setSaved] = useState(false);

  const [form, setForm] = useState({
    mode: scaling?.mode ?? 'auto',
    autoScalingEnabled: scaling?.autoScalingEnabled ?? true,
    cpuThreshold: scaling?.cpuThreshold ?? 70,
    memoryThreshold: scaling?.memoryThreshold ?? 78,
    minServers: scaling?.minServers ?? 3,
    maxServers: scaling?.maxServers ?? 16,
  });

  const validation = useMemo(() => {
    if (form.minServers > form.maxServers) return 'Min servers cannot exceed max servers.';
    return null;
  }, [form.maxServers, form.minServers]);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (validation) return;
    updateScaling(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 1600);
  };

  return (
    <form className="card stack" onSubmit={submit}>
      <h2>Scaling Control Panel</h2>
      <div className="form-grid">
        <label>
          Scaling Mode
          <select value={form.mode} onChange={(e) => setForm((s) => ({ ...s, mode: e.target.value as 'auto' | 'manual' }))}>
            <option value="auto">Auto</option>
            <option value="manual">Manual</option>
          </select>
        </label>
        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={form.autoScalingEnabled}
            onChange={(e) => setForm((s) => ({ ...s, autoScalingEnabled: e.target.checked }))}
          />
          Enable Auto Scaling
        </label>
        <label>
          CPU Threshold (%)
          <input
            type="number"
            min={5}
            max={95}
            value={form.cpuThreshold}
            onChange={(e) => setForm((s) => ({ ...s, cpuThreshold: Number(e.target.value) }))}
          />
        </label>
        <label>
          Memory Threshold (%)
          <input
            type="number"
            min={5}
            max={95}
            value={form.memoryThreshold}
            onChange={(e) => setForm((s) => ({ ...s, memoryThreshold: Number(e.target.value) }))}
          />
        </label>
        <label>
          Min Servers
          <input
            type="number"
            min={1}
            max={100}
            value={form.minServers}
            onChange={(e) => setForm((s) => ({ ...s, minServers: Number(e.target.value) }))}
          />
        </label>
        <label>
          Max Servers
          <input
            type="number"
            min={1}
            max={100}
            value={form.maxServers}
            onChange={(e) => setForm((s) => ({ ...s, maxServers: Number(e.target.value) }))}
          />
        </label>
      </div>
      {validation ? <p className="error">{validation}</p> : null}
      <div className="row">
        <button className="btn btn-primary" type="submit" disabled={Boolean(validation)}>
          Save Scaling Configuration
        </button>
        {saved ? <span className="success">Scaling policy updated.</span> : null}
      </div>
    </form>
  );
};
