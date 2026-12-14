import { Outlet, Link, useLocation, useNavigate, useOutletContext } from 'react-router-dom';
import type { AdminSession } from '@/src/components/admin/AuthGuard';
import {
  LayoutDashboard,
  FileText,
  Users,
  Settings,
  Layers,
  LogOut,
  Search,
  Database,
  Image as ImageIcon,
  CreditCard,
  Briefcase,
  PanelLeft,
  ArrowUpRight,
} from 'lucide-react';
import { useState } from 'react';
import { authService } from '@/src/lib/supabase';
import { cn, matchesSearch } from '@/src/lib/utils';
import { BrandMark } from '@/src/components/brand/BrandMark';

export function AdminLayout() {
  const { email } = useOutletContext<AdminSession>();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [isSidebarOpen, setSidebarOpen] = useState(() => window.matchMedia('(min-width: 768px)').matches);
  const [searchTerm, setSearchTerm] = useState('');

  const menuItems = [
    { label: 'Visão Geral', icon: LayoutDashboard, href: '/admin/dashboard', group: 'Geral' },
    { label: 'Portfólio', icon: Briefcase, href: '/admin/portfolio', group: 'Conteúdo' },
    { label: 'Postagens', icon: FileText, href: '/admin/posts', group: 'Conteúdo' },
    { label: 'Páginas', icon: Layers, href: '/admin/conteudo/paginas', group: 'Conteúdo' },
    { label: 'Serviços', icon: Briefcase, href: '/admin/conteudo/servicos', group: 'Conteúdo' },
    { label: 'Blog', icon: FileText, href: '/admin/conteudo/blog', group: 'Conteúdo' },
    { label: 'Leads & CRM', icon: Users, href: '/admin/crm/leads', group: 'Comercial' },
    { label: 'Pedidos & Vendas', icon: CreditCard, href: '/admin/financeiro/orders', group: 'Financeiro' },
    { label: 'Arquivos de Mídia', icon: ImageIcon, href: '/admin/midia/files', group: 'Infraestrutura' },
    { label: 'Registros de Auditoria', icon: Database, href: '/admin/observabilidade/audit-logs', group: 'Infraestrutura' },
    { label: 'Configurações', icon: Settings, href: '/admin/config/settings', group: 'Sistema' },
  ];

  const handleLogout = async () => {
    await authService.signOut();
    navigate('/admin/login');
  };

  const menuGroups = Array.from(new Set(menuItems.map((item) => item.group)));

  const filteredItems = menuItems.filter(item => matchesSearch(searchTerm, item.label, item.group));

  return (
    <div className="flex h-screen bg-surface-low overflow-hidden text-dark">
      {/* Sidebar */}
      <aside
        className={cn(
          'bg-dark text-white border-r border-graphite-border transition-all duration-200 flex flex-col shrink-0',
          isSidebarOpen ? 'w-40 md:w-64' : 'w-14 md:w-[72px]'
        )}
      >
        <div className="h-[72px] flex items-center justify-between px-4 border-b border-graphite-border">
          <Link to="/admin/dashboard" className="overflow-hidden">
            <BrandMark variant="dark" compact={!isSidebarOpen} />
          </Link>
        </div>

        <nav
          aria-label="Menu administrativo"
          className="flex-grow py-5 overflow-y-auto custom-scrollbar px-3 space-y-6"
        >
          {filteredItems.length === 0 && <p role="status" className="px-3 text-sm text-zinc-400">Nenhum módulo encontrado.</p>}
          {menuGroups.map((group) => {
            const groupItems = filteredItems.filter((item) => item.group === group);
            if (groupItems.length === 0) return null;

            return (
              <div key={group} className="space-y-1">
                {isSidebarOpen && (
                  <p className="px-3 text-[11px] font-mono uppercase tracking-wider text-zinc-500 font-medium mb-2">
                    {group}
                  </p>
                )}
                {groupItems.map((item) => {
                  const active = pathname.startsWith(item.href);
                  return (
                    <Link
                      key={item.href}
                      to={item.href}
                      title={!isSidebarOpen ? item.label : undefined}
                      className={cn(
                        'flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-colors duration-150',
                        active
                          ? 'bg-primary text-white'
                          : 'text-zinc-400 hover:text-white hover:bg-white/5'
                      )}
                    >
                      <item.icon
                        className={cn('w-4 h-4 shrink-0', isSidebarOpen ? 'mr-3' : 'mx-auto')}
                      />
                      {isSidebarOpen && <span className="truncate">{item.label}</span>}
                    </Link>
                  );
                })}
              </div>
            );
          })}
        </nav>

        <div className="p-3 border-t border-graphite-border space-y-1">
          <Link
            to="/"
            reloadDocument
            className="flex items-center px-3 py-2.5 rounded-lg text-xs font-medium text-zinc-400 hover:text-white hover:bg-white/5 transition-colors"
          >
            <ArrowUpRight className={cn('w-4 h-4 shrink-0', isSidebarOpen ? 'mr-3' : 'mx-auto')} />
            {isSidebarOpen && <span>Ver Site Público</span>}
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center px-3 py-2.5 rounded-lg text-sm font-medium text-zinc-400 hover:text-white hover:bg-white/5 transition-colors w-full cursor-pointer"
          >
            <LogOut className={cn('w-4 h-4 shrink-0', isSidebarOpen ? 'mr-3' : 'mx-auto')} />
            {isSidebarOpen && <span>Encerrar Sessão</span>}
          </button>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex-grow flex flex-col min-w-0">
        {/* Topbar */}
        <header className="h-[72px] bg-surface border-b border-surface-border flex items-center justify-between px-4 sm:px-8 gap-4 shrink-0">
          <div className="flex items-center gap-3 flex-grow max-w-xl">
            <button
              type="button"
              onClick={() => setSidebarOpen((prev) => !prev)}
              aria-label="Alternar barra lateral"
              aria-expanded={isSidebarOpen}
              className="w-10 h-10 rounded-lg border border-surface-border flex items-center justify-center text-dark hover:bg-surface-low transition-colors cursor-pointer shrink-0"
            >
              <PanelLeft className="w-4 h-4" />
            </button>

            <div className="relative w-full">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-subtle" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Filtrar módulos administrativos..."
                aria-label="Filtrar módulos administrativos"
                className="w-full h-10 pl-10 pr-4 bg-surface-low border border-surface-border rounded-lg text-sm text-dark placeholder:text-zinc-400 focus-visible:outline-none focus-visible:border-dark"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="text-right hidden sm:block">
              <p className="text-xs font-semibold text-dark">Administração Life DevTech</p>
              {email && <p className="text-[11px] font-mono text-ink-subtle">{email}</p>}
            </div>
            <div className="w-10 h-10 rounded-lg bg-dark text-white hidden sm:flex items-center justify-center font-mono text-xs font-semibold">
              LD
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-grow overflow-y-auto p-5 sm:p-8 bg-surface-low">
          <div className="max-w-6xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
