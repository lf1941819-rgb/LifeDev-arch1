import { useEffect, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/src/components/ui/Button';
import { getAdminAuditEvents, getAdminOrders, type AdminAuditEvent, type AdminOrder } from '@/src/lib/supabase';

const pages = [
  ['Página inicial', '/'], ['Soluções', '/solucoes'], ['Serviços', '/servicos'],
  ['Portfólio', '/portfolio'], ['Sobre', '/sobre'], ['Processo', '/processo'],
  ['Planos', '/planos'], ['Orçamento', '/orcamento'], ['Contato', '/contato'],
  ['Blog', '/blog'], ['Privacidade', '/legal/privacidade'], ['Termos de uso', '/legal/termos'],
];

export function AdminSitePages() {
  return (
    <ul className="bg-surface border border-surface-border rounded-xl divide-y divide-surface-border">
      {pages.map(([label, href]) => (
        <li key={href} className="p-4 flex flex-wrap justify-between gap-2">
          <span className="font-medium">{label}</span>
          <Link to={href} reloadDocument className="font-mono text-sm text-primary hover:underline">{href}</Link>
        </li>
      ))}
    </ul>
  );
}

const pageSize = 30;

function AdminRecordList<Row>({
  load, empty, render,
}: {
  load: (from: number, to: number) => Promise<{ data: Row[] | null; count: number | null; error: unknown }>;
  empty: string;
  render: (row: Row) => ReactNode;
}) {
  const [page, setPage] = useState(0);
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState<{ data: Row[]; count: number } | null>();
  useEffect(() => {
    let active = true;
    const start = page * pageSize;
    setResult(undefined);
    void load(start, start + pageSize - 1).then(value => {
      if (active) setResult(value.error || !value.data ? null : { data: value.data, count: value.count ?? 0 });
    }).catch(() => {
      if (active) setResult(null);
    });
    return () => { active = false; };
  }, [load, page, attempt]);

  if (result === undefined) return <p role="status">Carregando registros…</p>;
  if (!result) return (
    <div className="space-y-3">
      <p role="alert">Não foi possível consultar os registros.</p>
      <Button variant="outline" onClick={() => setAttempt(attempt + 1)}>Tentar novamente</Button>
    </div>
  );
  if (!result.data.length && page === 0) return <p role="status">{empty}</p>;

  return (
    <div className="space-y-4">
      <ul className="bg-surface border border-surface-border rounded-xl divide-y divide-surface-border">
        {result.data.map(render)}
      </ul>
      {(page > 0 || result.count > pageSize) && (
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="outline" disabled={page === 0} onClick={() => setPage(page - 1)}>Anterior</Button>
          <span>Página {page + 1}</span>
          <Button variant="outline" disabled={(page + 1) * pageSize >= result.count} onClick={() => setPage(page + 1)}>Próxima</Button>
        </div>
      )}
    </div>
  );
}

const dateTime = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short', timeZone: 'America/Sao_Paulo' });

export function AdminOrders() {
  return (
    <AdminRecordList load={getAdminOrders} empty="Nenhum pedido registrado." render={(order: AdminOrder) => (
      <li key={order.id} className="p-4 space-y-1">
        <p className="font-medium">{new Intl.NumberFormat('pt-BR', { style: 'currency', currency: order.currency }).format(order.total_amount)} · {order.status}</p>
        <p className="break-all text-sm text-ink-muted">{dateTime.format(new Date(order.created_at))} · {order.payment_provider} · {order.id}</p>
      </li>
    )} />
  );
}

export function AdminAudit() {
  return (
    <AdminRecordList load={getAdminAuditEvents} empty="Nenhum evento de auditoria registrado." render={(event: AdminAuditEvent) => (
      <li key={event.id} className="p-4 space-y-1">
        <p className="font-medium">{event.entity} · {event.action}</p>
        <p className="break-all text-sm text-ink-muted">{dateTime.format(new Date(event.created_at))} · {event.record_id}</p>
      </li>
    )} />
  );
}
