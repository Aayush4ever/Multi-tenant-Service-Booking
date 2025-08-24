// src/components/ProtectedRoute.tsx
import { Navigate, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';
import type { RootState } from '../../app/store';

interface Props {
  roles?: Array<'customer' | 'provider'>;
}

export default function ProtectedRoute({ roles }: Props) {
  const user = useSelector((s: RootState) => s.auth.user);

  if (!user) return <Navigate to="/login" replace />; // not logged in

  if (roles && !roles.includes(user.role)) return <Navigate to="/" replace />; // role mismatch

  return <Outlet />; // render children routes
}