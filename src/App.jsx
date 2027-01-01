import { Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import ApplicationCreate from "./pages/ApplicationCreate";
import ApplicationEdit from "./pages/ApplicationEdit";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Routes>
      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/applications/new" element={<ApplicationCreate />} />
        <Route path="/applications/:id/edit" element={<ApplicationEdit />} />
      </Route>
    </Routes>
  );
}

export default App;

