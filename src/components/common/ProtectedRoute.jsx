// src/components/common/ProtectedRoute.jsx
import { Navigate } from 'react-router-dom';

/**
 * Component untuk melindungi route yang memerlukan autentikasi
 * Jika user belum login (tidak ada token), redirect ke login page
 */
function ProtectedRoute({ children }) {
  const token = localStorage.getItem('token');

  if (!token) {
    // Redirect ke halaman login jika belum ada token
    return <Navigate to="/admin/daerah" replace />;
  }

  // Jika ada token, render children (halaman yang dilindungi)
  return children;
}

export default ProtectedRoute;
