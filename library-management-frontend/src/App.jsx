import { Routes, Route, Navigate } from "react-router-dom";
import DashboardLayout from "./layouts/DashboardLayout";
import DashboardHome from "./pages/DashboardHome";
import Circulation from "./pages/Circulation";
import Books from "./pages/Books";
import Members from "./pages/Members"; // Ensure imported
import Reports from "./pages/Reports"; // Ensure imported
import Login from "./pages/Login";
import { useAuthStore } from "./store/useAuthStore";

function App() {
  const { token } = useAuthStore();

  return (
    <Routes>
      {/* Public Route */}
      <Route
        path="/login"
        element={!token ? <Login /> : <Navigate replace to="/dashboard" />}
      />

      {/* Protected Routes - Saare pages is DashboardLayout ke andar hone chahiye */}
      <Route
        path="/dashboard"
        element={token ? <DashboardLayout /> : <Navigate replace to="/login" />}
      >
        <Route index element={<DashboardHome />} />
        <Route path="circulation" element={<Circulation />} />
        <Route path="books" element={<Books />} />
        <Route path="members" element={<Members />} />
        <Route path="reports" element={<Reports />} />
      </Route>

      {/* Default Redirect */}
      <Route path="*" element={<Navigate to="/dashboard" />} />
    </Routes>
  );
}

export default App;
