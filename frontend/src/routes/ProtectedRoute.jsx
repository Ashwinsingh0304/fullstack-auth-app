// src/routes/ProtectedRoute.jsx
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';

// Requires authentication
export const ProtectedRoute = () => {
  const { user, accessToken, isInitialized } = useSelector((s) => s.auth);
  const location = useLocation();

  if (!isInitialized) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!accessToken || !user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <Outlet />;
};

// Requires specific role
export const RoleRoute = ({ role }) => {
  const { user } = useSelector((s) => s.auth);

  if (user?.role !== role) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
};

// Redirect if already logged in
export const GuestRoute = () => {
  const { user, accessToken } = useSelector((s) => s.auth);

  if (accessToken && user) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
};
