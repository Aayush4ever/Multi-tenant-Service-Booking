import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import ProviderDashboard from "./pages/ProviderDashboard";
import ProtectedRoute from "./features/auth/ProtectedRoute";

export default function App() {
  return (
    <Router>
      <Navbar />
      <div className="pt-16">
        <Routes>
          <Route path="/" element={<div>Home Page</div>} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* Customer-only routes */}
          <Route element={<ProtectedRoute roles={['customer']} />}>
            <Route path="/dashboard" element={<Dashboard />} />
          </Route>

          {/* Provider-only routes */}
          <Route element={<ProtectedRoute roles={['provider']} />}>
            <Route path="/provider-dashboard" element={<ProviderDashboard />} />
          </Route>
        </Routes>
      </div>
    </Router>
  );
}