import { Navigate, Route, Routes } from "react-router-dom";
import ApplicationCreate from "./pages/ApplicationCreate";
import ApplicationEdit from "./pages/ApplicationEdit";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/applications/new" element={<ApplicationCreate />} />
        <Route path="/applications/:id/edit" element={<ApplicationEdit />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;