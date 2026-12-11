import { useEffect, useState } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { authService } from '@/src/lib/supabase';

type Access =
  | { status: 'loading' | 'signed-out' | 'denied' | 'unavailable' }
  | { status: 'authorized'; email: string | null };

export type AdminSession = { email: string | null };

export function AuthGuard() {
  const [access, setAccess] = useState<Access>({ status: 'loading' });
  const location = useLocation();

  useEffect(() => {
    let active = true;

    async function checkAuth() {
      try {
        const sessionResult = await authService.getSession();
        if (!active) return;

        const { session } = sessionResult.data;
        if (!session) {
          setAccess({ status: 'signed-out' });
          return;
        }

        const { data: profile, error } = await authService.getProfile(session.user.id);
        if (!active) return;

        if (error) {
          setAccess({ status: 'unavailable' });
        } else if (profile?.role !== 'admin' || profile.is_active !== true) {
          await authService.signOut();
          if (active) setAccess({ status: 'denied' });
        } else {
          setAccess({ status: 'authorized', email: session.user.email ?? null });
        }
      } catch {
        if (active) setAccess({ status: 'unavailable' });
      }
    }

    void checkAuth();
    return () => { active = false; };
  }, []);

  if (access.status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-zinc-50">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (access.status !== 'authorized') {
    return <Navigate to="/admin/login" state={{ from: location, status: access.status }} replace />;
  }

  const session: AdminSession = { email: access.email };
  return <Outlet context={session} />;
}
