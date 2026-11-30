import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { hasAnyRole, isAdminRole } from '../utils/roles';

function ProtectedRoute({ children, adminOnly = false, allowedRoles }) {
  const { isAuthenticated, role } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  if (adminOnly && !isAdminRole(role)) {
    return <Navigate to="/" replace />;
  }
  if (allowedRoles && !hasAnyRole(role, allowedRoles)) {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default ProtectedRoute;