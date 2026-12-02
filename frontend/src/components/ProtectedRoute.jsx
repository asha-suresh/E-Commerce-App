import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const NOTICES = {
  '/cart': 'Sign in to view your cart.',
  '/wishlist': 'Sign in to see your wishlist.',
  '/checkout': 'Sign in to check out.',
  '/orders': 'Sign in to see your orders.',
};

/** Account pages: guests are sent to sign in, told why, and brought back afterwards. */
export function ProtectedRoute() {
  const { isAuthenticated } = useAuth();
  const location = useLocation();
  if (isAuthenticated) return <Outlet />;
  const notice = NOTICES[location.pathname] ?? 'Please sign in to continue.';
  return <Navigate to="/login" replace state={{ from: location, notice }} />;
}

/** For login/register/forgot pages: signed-in users are sent to the shop. */
export function GuestRoute() {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <Navigate to="/" replace /> : <Outlet />;
}
