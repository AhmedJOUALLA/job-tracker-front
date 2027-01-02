import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import StatsCards from '../components/StatsCards';
import { STATUSES } from '../constants';
import StatusBadge from '../components/StatusBadge';
import {
  deleteApplication,
  getApplications,
  getStats,
  updateApplication,
} from '../api/applications';

export default function Dashboard() {
  const { user } = useAuth();

  const [applications, setApplications] = useState([]);
  const [stats, setStats] = useState(null);
  const [statusFilter, setStatusFilter] = useState('');
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // 1. Statistiques
  const loadStats = useCallback(async () => {
    try {
      const res = await getStats();
      setStats(res.data);
    } catch {
      // les statistiques ne sont pas vitales : on n'affiche rien si elles échouent
    }
  }, []);

  useEffect(() => {
    loadStats();
  }, [loadStats]);

  // 2. Attendre 400 ms après la dernière frappe (debounce)
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search.trim()), 400);
    return () => clearTimeout(timer);
  }, [search]);

  // 3. Charger la liste quand le filtre ou la recherche change
  useEffect(() => {
    let ignore = false;

    const load = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await getApplications({
          status: statusFilter || undefined,
          search: debouncedSearch || undefined,
        });
        if (!ignore) setApplications(res.data.data);
      } catch {
        if (!ignore) setError('Could not load your applications.');
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    load();

    return () => {
      ignore = true;
    };
  }, [statusFilter, debouncedSearch]);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this application?')) return;
    try {
      await deleteApplication(id);
      setApplications((prev) => prev.filter((app) => app.id !== id));
      loadStats();
    } catch {
      setError('Could not delete this application.');
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      const res = await updateApplication(id, { status });
      const updated = res.data.data;

      setApplications((prev) =>
        statusFilter && updated.status !== statusFilter
          ? prev.filter((app) => app.id !== id)
          : prev.map((app) => (app.id === id ? updated : app))
      );
      loadStats();
    } catch {
      setError('Could not update the status.');
    }
  };

  const hasFilters = statusFilter || debouncedSearch;

  return (
    <div>
      <div className="page-head">
        <div>
          <h1>Hello {user.name}</h1>
          <p className="muted">Track your job applications in one place.</p>
        </div>
        <Link to="/applications/new" className="btn btn-primary">
          + New application
        </Link>
      </div>
  
      <StatsCards stats={stats} />
  
      <div className="toolbar">
        <div className="filters">
          {['', ...STATUSES].map((s) => (
            <button
              key={s || 'all'}
              className={`pill ${statusFilter === s ? 'active' : ''}`}
              onClick={() => setStatusFilter(s)}
            >
              {s || 'all'}
            </button>
          ))}
        </div>
  
        <input
          type="search"
          className="search"
          placeholder="Search by company..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
  
      {error && <p className="alert">{error}</p>}
  
      {loading ? (
        <p className="muted">Loading...</p>
      ) : applications.length === 0 ? (
        <p className="empty">
          {hasFilters
            ? 'No applications match your filters.'
            : 'No applications yet. Add your first one!'}
        </p>
      ) : (
        <ul className="app-list">
          {applications.map((app) => (
            <li key={app.id} className="app-card">
              <div>
                <h3>{app.company}</h3>
                <p className="muted">{app.position}</p>
                <p className="meta">Applied on {app.applied_at?.slice(0, 10)}</p>
              </div>
  
              <div className="app-side">
                <StatusBadge status={app.status} />
                <div className="actions">
                  <select
                    value={app.status}
                    onChange={(e) => handleStatusChange(app.id, e.target.value)}
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                  <Link to={`/applications/${app.id}/edit`} className="btn btn-ghost">
                    Edit
                  </Link>
                  <button className="btn btn-danger" onClick={() => handleDelete(app.id)}>
                    Delete
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}