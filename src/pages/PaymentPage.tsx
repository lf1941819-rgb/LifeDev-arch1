import { Link } from 'react-router-dom';
import { ArrowLeft, MessageCircle } from 'lucide-react';
import { Button } from '@/src/components/ui/Button';
import { usePublicSite } from '@/src/components/layouts/PublicLayout';

export function PaymentPage() {
  const { whatsappUrl } = usePublicSite();

  return (
    <section className="section-container py-16 lg:py-24">
      <div className="mx-auto max-w-xl space-y-6 rounded-xl border border-surface-border bg-surface p-6 sm:p-10">
        <h1 className="font-display text-3xl font-bold text-dark">Pagamento</h1>
        <p className="text-ink-muted">
          O pagamento online está indisponível. Fale com nossa equipe para combinar as condições do seu projeto.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button asChild>
            <a href={whatsappUrl} target="_blank" rel="noreferrer">
              <MessageCircle className="mr-2 h-4 w-4" /> Falar com a equipe
            </a>
          </Button>
          <Button asChild variant="outline">
            <Link to="/orcamento">
              <ArrowLeft className="mr-2 h-4 w-4" /> Solicitar orçamento
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
