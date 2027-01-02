import { Link, useNavigate } from "react-router-dom";
import { createApplication } from "../api/applications";
import ApplicationForm from "../components/ApplicationForm";

export default function ApplicationCreate() {
  const navigate = useNavigate();

  const handleSubmit = async (data) => {
    await createApplication(data);
    navigate("/");
  };

  return (
    <div>
      <div className="page-head">
        <h1>New application</h1>
        <Link to="/" className="btn btn-ghost">Back</Link>
      </div>
      <div className="panel">
        <ApplicationForm onSubmit={handleSubmit} submitLabel="Create" />
      </div>
    </div>
  );
}
