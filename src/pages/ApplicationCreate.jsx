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
      <h1>New application</h1>
      <ApplicationForm onSubmit={handleSubmit} submitLabel="Create" />
      <Link to="/">Back</Link>
    </div>
  );
}
