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
    let signedOut = false;
    let unsubscribe: (() => void) | undefined;

    async function checkAuth() {
      try {
        const stop = await authService.onSignOut(() => {
          signedOut = true;
          if (active) setAccess(current => current.status === 'denied' ? current : { status: 'signed-out' });
        });
        if (!active) {
          stop();
          return;
        }
        unsubscribe = stop;

        const sessionResult = await authService.getSession();
        if (!active || signedOut) return;

        const { session } = sessionResult.data;
        if (!session) {
          setAccess({ status: 'signed-out' });
          return;
        }

        const { data: { user }, error: authError } = await authService.getUser();
        if (!active || signedOut) return;

        if (authError || !user || user.id !== session.user.id) {
          setAccess({ status: 'unavailable' });
          return;
        }
        if (user.is_anonymous) {
          setAccess({ status: 'denied' });
          return;
        }

        const { data: profile, error } = await authService.getProfile(user.id);
        if (!active || signedOut) return;

        if (error) {
          setAccess({ status: 'unavailable' });
        } else if (profile?.role !== 'admin' || profile.is_active !== true) {
          setAccess({ status: 'denied' });
          await authService.signOut();
        } else {
          setAccess({ status: 'authorized', email: user.email ?? null });
        }
      } catch {
        if (active && !signedOut) setAccess({ status: 'unavailable' });
      }
    }

    void checkAuth();
    return () => {
      active = false;
      unsubscribe?.();
    };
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
