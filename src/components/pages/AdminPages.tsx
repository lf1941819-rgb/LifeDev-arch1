import { formatArticleDate } from '@/src/lib/utils';
import { AdminSitePages, AdminOrders, AdminAudit } from './AdminRecords';
import { FormEvent, useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/src/components/ui/Button';
import { Input } from '@/src/components/ui/Input';
import { BrandMark } from '@/src/components/brand/BrandMark';
import { authService, getPosts, isSupabaseConfigured } from '@/src/lib/supabase';
import { SERVICES, BRAND_ASSETS } from '@/src/constants';
import { ResilientImage } from '@/src/components/ui/ResilientImage';

export function AdminLoginPage() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const configured = isSupabaseConfigured();
  const accessError = state?.status === 'denied'
    ? 'O painel exige um perfil de administrador ativo. Verifique o cadastro da conta com o responsável pelo Supabase.'
    : state?.status === 'unavailable'
      ? 'Não foi possível verificar a permissão de acesso. Tente novamente em instantes.'
      : '';
  const feedback = !configured
    ? 'A autenticação administrativa está indisponível neste ambiente.'
    : errorMsg || accessError;

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    if (!configured) return;
    setErrorMsg('');
    setIsLoading(true);

    try {
      const { error } = await authService.signIn(email.trim(), password);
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

          {feedback && (
            <p role="alert" className="text-xs font-medium text-primary">
              {feedback}
            </p>
          )}

          <Button type="submit" size="lg" className="w-full" isLoading={isLoading} disabled={!configured}>
            Acessar Painel
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </form>
      </div>
    </div>
  );
}

type AdminBlogPost = {
  id: string;
  title: string;
  category: string | null;
  published_at: string | null;
  status: string;
};

function AdminBlogPosts() {
  const [posts, setPosts] = useState<AdminBlogPost[] | null>();

  useEffect(() => {
    let active = true;
    async function load() {
      const result = await getPosts().catch(() => null);
      if (active) setPosts(result?.error ? null : result?.data ?? null);
    }
    void load();
    return () => { active = false; };
  }, []);

  if (!posts?.length) {
    return (
      <div role="status" className="bg-surface border border-surface-border rounded-xl p-8 text-sm text-ink-muted">
        {posts === undefined ? 'Carregando postagens…' : posts === null ? 'Postagens indisponíveis.' : 'Nenhuma postagem cadastrada.'}
      </div>
    );
  }

  return (
    <div className="bg-surface border border-surface-border rounded-xl divide-y divide-surface-border">
      {posts.map((post) => (
        <div key={post.id} className="p-5 flex items-center justify-between gap-4">
          <div>
            <p className="font-semibold text-dark text-sm">{post.title}</p>
            <p className="text-xs text-ink-muted">
              {[post.category, post.published_at && formatArticleDate(post.published_at)].filter(Boolean).join(' · ')}
            </p>
          </div>
          <span className="text-xs font-mono text-primary">{post.status}</span>
        </div>
      ))}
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
  mode: 'services' | 'blog' | 'media' | 'pages' | 'orders' | 'audit';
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

      {mode === 'blog' && <AdminBlogPosts />}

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

      {mode === 'pages' && <AdminSitePages />}
      {mode === 'orders' && <AdminOrders />}
      {mode === 'audit' && <AdminAudit />}
    </div>
  );
}
