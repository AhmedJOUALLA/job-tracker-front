import { useEffect } from "react";
import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getApplication, updateApplication } from "../api/applications";
import ApplicationForm from "../components/ApplicationForm";

export default function ApplicationEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [application, setApplication] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await getApplication(id);
        const data = res.data.data;
        setApplication({
          company: data.company,
          position: data.position,
          status: data.status,
          applied_at: data.applied_at,
          link: data.link ?? "",
          notes: data.notes ?? "",
        });
      } catch (err) {
        setError(
          err.response?.status === 403 || err.response?.status === 404
            ? "Application not found"
            : "Could not load this application",
        );
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [id]);

  const handleSubmit = async (data) => {
    await updateApplication(id, data);
    navigate("/");
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div>
      <div className="page-head">
        <h1>Edit application</h1>
        <Link to="/" className="btn btn-ghost">Back</Link>
      </div>
      <div className="panel">
        <ApplicationForm
          initialValues={application}
          onSubmit={handleSubmit}
          submitLabel="Save"
        />
      </div>
    </div>
  );
}
