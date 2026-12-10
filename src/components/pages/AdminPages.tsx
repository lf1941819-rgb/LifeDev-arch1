import { FormEvent, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/src/components/ui/Button';
import { Input } from '@/src/components/ui/Input';
import { BrandMark } from '@/src/components/brand/BrandMark';
import { authService, isSupabaseConfigured } from '@/src/lib/supabase';
import { SERVICES, BLOG_POSTS, BRAND_ASSETS } from '@/src/constants';
import { ResilientImage } from '@/src/components/ui/ResilientImage';

export function AdminLoginPage() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setIsLoading(true);

    try {
      if (!isSupabaseConfigured()) {
        setErrorMsg('O acesso administrativo está indisponível. O Supabase precisa ser configurado.');
        return;
      }
      const { error } = await authService.signIn(email, password);
      if (error) {
        setErrorMsg('Não foi possível autenticar. Verifique suas credenciais e a conexão.');
        return;
      }
      const requestedPath = state?.from?.pathname;
      navigate(requestedPath?.startsWith('/admin/') ? requestedPath : '/admin/dashboard', { replace: true });
    } catch {
      setErrorMsg('Não foi possível autenticar no momento.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-surface-low arch-grid-light flex items-center justify-center p-5">
      <div className="w-full max-w-md bg-surface border border-surface-border rounded-xl shadow-[var(--shadow-card)] p-8 sm:p-10 space-y-8">
        <div className="space-y-4 border-b border-surface-border pb-6">
          <BrandMark variant="light" />
          <div className="space-y-1">
            <h1 className="text-2xl font-display font-bold text-dark">Portal Administrativo</h1>
            <p className="text-xs text-ink-muted">
              Acesso operacional para gestão de leads, conteúdo e pedidos.
            </p>
          </div>
        </div>

        <form className="space-y-5" onSubmit={handleLogin}>
          <Input
            label="E-mail"
            name="email"
            autoComplete="username"
            type="email"
            placeholder="admin@lifedevtech.com.br"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <Input
            label="Senha"
            name="password"
            autoComplete="current-password"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {errorMsg && (
            <p role="alert" className="text-xs font-medium text-primary">
              {errorMsg}
            </p>
          )}

          <Button type="submit" size="lg" className="w-full" isLoading={isLoading}>
            Acessar Painel
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </form>
      </div>
    </div>
  );
}

export function AdminSectionPlaceholder({
  title,
  description,
  mode,
}: {
  title: string;
  description: string;
  mode?: 'services' | 'blog' | 'media' | 'generic';
}) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-display font-bold text-dark">{title}</h1>
        <p className="text-xs text-ink-muted mt-1">{description}</p>
      </div>

      {mode === 'services' && (
        <div className="bg-surface border border-surface-border rounded-xl divide-y divide-surface-border">
          {SERVICES.map((s) => (
            <div key={s.id} className="p-5 flex items-center justify-between gap-4">
              <div>
                <p className="font-semibold text-dark text-sm">
                  {s.code}. {s.title}
                </p>
                <p className="text-xs text-ink-muted">{s.category}</p>
              </div>
              <span className="text-xs font-mono text-ink-subtle">{s.price_range}</span>
            </div>
          ))}
        </div>
      )}

      {mode === 'blog' && (
        <div className="bg-surface border border-surface-border rounded-xl divide-y divide-surface-border">
          {BLOG_POSTS.map((post) => (
            <div key={post.id} className="p-5 flex items-center justify-between gap-4">
              <div>
                <p className="font-semibold text-dark text-sm">{post.title}</p>
                <p className="text-xs text-ink-muted">
                  {post.category} · {post.published_at}
                </p>
              </div>
              <span className="text-xs font-mono text-primary">{post.status}</span>
            </div>
          ))}
        </div>
      )}

      {mode === 'media' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {Object.entries(BRAND_ASSETS).map(([key, src]) => (
            <div key={key} className="bg-surface border border-surface-border rounded-xl overflow-hidden">
              <ResilientImage src={src} alt={key} className="aspect-[16/10]" />
              <div className="p-4">
                <p className="text-xs font-mono text-dark">{key}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {(!mode || mode === 'generic') && (
        <div className="bg-surface border border-surface-border rounded-xl p-8 text-sm text-ink-muted">
          Módulo preparado para integração operacional com a instância Supabase configurada no ambiente.
        </div>
      )}
    </div>
  );
}
