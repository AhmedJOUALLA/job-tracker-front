import { useState } from "react";
import {
  deleteApplication,
  getApplications,
  updateApplication,
} from "../api/applications";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useEffect } from "react";
import { STATUES } from "../constants";
export default function Dashboard() {
  const { user, logout } = useAuth();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const res = await getApplications();
        setApplications(res.data.data);
      } catch {
        setError("Could not load your applications.");
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this application?")) return;
    try {
      await deleteApplication(id);
      setApplications((prev) => prev.filter((app) => app.id != id));
    } catch {
      setError("Could not delete this application");
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      const res = await updateApplication(id, { status });
      setApplications((prev) =>
        prev.map((app) => (app.id == id ? res.data.data : app)),
      );
    } catch {
      setError("Could not update the status.");
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <header>
        <h1>Hello {user.name}</h1>
        <button onClick={logout}>Logout</button>
      </header>
      <Link to="/applications/new">New applications</Link>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <ul>
        {applications.map((app) => (
          <li key={app.id}>
            <strong>{app.company}</strong> - {app.position}
            <br />
            <div>
              <select
                value="{app.status}"
                onChange={(e) => handleStatusChange(app.id, e.target.value)}
              >
                {STATUES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              | {app.applied_at?.slice(0, 10)}
            </div>
            <button onClick={() => handleDelete(app.id)}>Delete</button>
            <link to={`/applications/${app.id}/edit`}>Edit</link>
          </li>
        ))}
      </ul>
    </div>
  );
}
