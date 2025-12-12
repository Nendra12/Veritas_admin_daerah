// src/App.jsx
import { Routes, Route, Outlet, Navigate } from "react-router-dom";

// Components
import ProtectedRoute from "./components/common/ProtectedRoute";

// Admin Daerah
import AdminRegionLayout from "./components/admin/AdminRegionLayout";
import RegionDashboard from "./pages/admin/RegionDashboard";
import RegionDecisionsList from "./pages/admin/RegionDecisionsList";
import RegionDecisionForm from "./pages/admin/RegionDecisionForm";
import AdminRegionLogin from "./pages/admin/AdminRegionLogin";
import RegionProfile from "./pages/admin/RegionProfile";

function App() {
  return (
    <Routes>
      {/* ketika user buka "/" langsung diarahkan ke /admin/daerah */}
      <Route path="/" element={<Navigate to="/admin/daerah" replace />} />

      {/* ==== LOGIN ADMIN DAERAH ==== */}
      <Route path="/admin/daerah" element={<AdminRegionLogin />} />

      {/* ==== PANEL ADMIN DAERAH (PROTECTED) ==== */}
      <Route 
        path="/admin/daerah/panel" 
        element={
          <ProtectedRoute>
            <AdminRegionLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<RegionDashboard />} />
        <Route path="dashboard" element={<RegionDashboard />} />
        <Route path="putusan" element={<RegionDecisionsList />} />
        <Route
          path="putusan/baru"
          element={<RegionDecisionForm mode="create" />}
        />
        <Route
          path="putusan/:id/edit"
          element={<RegionDecisionForm mode="edit" />}
        />
        <Route path="profil" element={<RegionProfile />} />
      </Route>
    </Routes>
  );
}

export default App;
