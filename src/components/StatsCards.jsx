import { STATUSES } from '../constants';

export default function StatsCards({ stats }) {
  if (!stats) return null;

  return (
    <div className="stats">
      <div className="stat-card">
        <span className="stat-number">{stats.total}</span>
        <span className="stat-label">total</span>
      </div>

      {STATUSES.map((status) => (
        <div key={status} className={`stat-card stat-${status}`}>
          <span className="stat-number">{stats.by_status[status]}</span>
          <span className="stat-label">{status}</span>
        </div>
      ))}
    </div>
  );
}