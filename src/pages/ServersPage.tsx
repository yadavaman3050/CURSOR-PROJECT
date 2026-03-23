import { useMemo, useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import { formatPct, formatTraffic } from '../utils/format';

export const ServersPage = () => {
  const servers = useAppStore((state) => state.servers);
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all');
  const [sortBy, setSortBy] = useState<'cpu' | 'memory' | 'network'>('cpu');

  const filtered = useMemo(() => {
    return [...servers]
      .filter((server) => (statusFilter === 'all' ? true : server.status === statusFilter))
      .filter((server) => server.id.includes(query) || server.region.includes(query))
      .sort((a, b) => b[sortBy] - a[sortBy]);
  }, [query, servers, sortBy, statusFilter]);

  return (
    <div className="stack">
      <div className="page-head">
        <h2>Server Instances</h2>
        <div className="row">
          <input
            placeholder="Search by id or region"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="input"
          />
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as typeof statusFilter)}>
            <option value="all">All</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value as typeof sortBy)}>
            <option value="cpu">Sort by CPU</option>
            <option value="memory">Sort by Memory</option>
            <option value="network">Sort by Network</option>
          </select>
        </div>
      </div>

      <div className="table-wrap card">
        <table>
          <thead>
            <tr>
              <th>Instance ID</th>
              <th>Status</th>
              <th>Region</th>
              <th>CPU</th>
              <th>Memory</th>
              <th>Network</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((server) => (
              <tr key={server.id}>
                <td>{server.id}</td>
                <td>
                  <span className={`status-dot ${server.status}`}>{server.status}</span>
                </td>
                <td>{server.region}</td>
                <td>{formatPct(server.cpu)}</td>
                <td>{formatPct(server.memory)}</td>
                <td>{formatTraffic(server.network)}</td>
                <td>
                  <div className="row">
                    <button className="btn btn-ghost" type="button">
                      Restart
                    </button>
                    <button className="btn btn-danger" type="button">
                      Terminate
                    </button>
                    <button className="btn btn-primary" type="button">
                      Inspect
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
