import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import StatsCards from '../components/StatsCards';
import { STATUSES } from '../constants';
import {
  deleteApplication,
  getApplications,
  getStats,
  updateApplication,
} from '../api/applications';

export default function Dashboard() {
  const { user, logout } = useAuth();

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
      <header>
        <h1>Hello {user.name}</h1>
        <button onClick={logout}>Logout</button>
      </header>

      <StatsCards stats={stats} />

      <Link to="/applications/new">+ New application</Link>

      <div style={{ margin: '1rem 0' }}>
        {['', ...STATUSES].map((s) => (
          <button
            key={s || 'all'}
            onClick={() => setStatusFilter(s)}
            style={{ fontWeight: statusFilter === s ? 'bold' : 'normal' }}
          >
            {s || 'all'}
          </button>
        ))}
      </div>

      <input
        type="search"
        placeholder="Search by company..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {loading ? (
        <p>Loading...</p>
      ) : applications.length === 0 ? (
        <p>
          {hasFilters
            ? 'No applications match your filters.'
            : 'No applications yet.'}
        </p>
      ) : (
        <ul>
          {applications.map((app) => (
            <li key={app.id}>
              <strong>{app.company}</strong> - {app.position}
              <br />
              <select
                value={app.status}
                onChange={(e) => handleStatusChange(app.id, e.target.value)}
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              {' | '}
              {app.applied_at?.slice(0, 10)}
              <br />
              <Link to={`/applications/${app.id}/edit`}>Edit</Link>{' '}
              <button onClick={() => handleDelete(app.id)}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}