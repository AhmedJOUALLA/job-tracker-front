import { STATUES } from "../constants";

export default function StatsCards({ stats }) {
  if (!stats) return null;

  return (
    <div style={{ display: 'flex', gap: '1rem', margin: '1rem 0' }}>
      <div>
        <strong>{stats.total}</strong>
        <br />
        total
      </div>

      {STATUES.map((status) => {
        <div key={status}>
          <strong>{stats.by_status[status]}</strong>
          <br />
          {status}
        </div>;
      })}
    </div>
  );
}
