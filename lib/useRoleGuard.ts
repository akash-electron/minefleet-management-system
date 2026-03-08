import { useAuth, type UserRole } from './authContext';

export function useRoleGuard(requiredRole: UserRole) {
  const { user } = useAuth();
  return user?.role === requiredRole;
}

export function useIsAdmin() {
  return useRoleGuard('admin');
}

export function useIsEmployee() {
  return useRoleGuard('employee');
}
