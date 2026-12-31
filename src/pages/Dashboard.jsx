import { useState } from "react";
import { getApplications } from "../api/applications";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useEffect } from "react";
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
            <p>
              {app.status} | {app.applied_at?.slice(0, 10)}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
