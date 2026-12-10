import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/src/components/ui/Button';
import { Input } from '@/src/components/ui/Input';
import { submitLead } from '@/src/data/public';
import { CheckCircle2, AlertCircle, ArrowUpRight, Mail, MessageCircle } from 'lucide-react';
import { usePublicSite } from '@/src/components/layouts/PublicLayout';

const leadSchema = z.object({
  full_name: z.string().min(3, 'Nome muito curto'),
  email: z.string().email('E-mail inválido'),
  phone: z.string().min(10, 'Telefone ou WhatsApp inválido'),
  message: z.string().optional(),
});

type LeadFormValues = z.infer<typeof leadSchema>;

export function LeadCaptureSection() {
  const { contactEmail, whatsappUrl } = usePublicSite();
  const [state, setState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<LeadFormValues>({
    resolver: zodResolver(leadSchema),
  });

  const onSubmit = async (data: LeadFormValues) => {
    setState('loading');
    try {
      await submitLead(data);
      setState('success');
      reset();
    } catch {
      setState('error');
    }
  };

  return (
    <section
      className="bg-dark text-white py-20 lg:py-28 border-t border-graphite-border relative overflow-hidden"
      id="contato-lead"
    >
      <div className="absolute inset-0 arch-grid-dark opacity-60 pointer-events-none" />
      <div className="absolute inset-0 hero-radial-aura opacity-70 pointer-events-none" />

      <div className="section-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Executive Briefing */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <span className="editorial-kicker-dark">
                <span className="w-2 h-2 bg-primary inline-block" aria-hidden="true" />
                Entrada para Projetos de Tecnologia
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white leading-[1.08]">
                Leve IA aplicada e engenharia proprietária para sua operação.
              </h2>
              <p className="text-zinc-300 text-base lg:text-lg leading-relaxed">
                Compartilhe o desafio técnico ou operacional da sua organização. Avaliamos a arquitetura ideal — agentes autônomos, sistemas web ou automação — e retornamos em até 24h úteis.
              </p>
            </div>

            <div className="border-t border-graphite-border pt-6 space-y-4">
              {[
                'Diagnóstico arquitetural de sistemas, dados e automação',
                'Definição de agentes inteligentes e integrações por API',
                'Proposta modular com cronograma e escopo transparente',
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 text-sm text-zinc-300">
                  <span className="font-mono text-xs text-primary mt-0.5 tabular-metrics">
                    0{i + 1}.
                  </span>
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-4 text-sm text-zinc-300">
              <a
                href={`mailto:${contactEmail}`}
                className="inline-flex items-center gap-2 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-primary" />
                <span>{contactEmail}</span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 hover:text-white transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-primary" />
                <span>Canal Direto via WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right Form Surface */}
          <div className="lg:col-span-7">
            <div className="bg-surface text-dark border border-surface-border rounded-xl p-6 sm:p-10 shadow-[var(--shadow-elevated)]">
              {state === 'success' ? (
                <div className="py-12 text-center space-y-5">
                  <div className="w-14 h-14 bg-primary-soft text-primary rounded-xl flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-display font-bold text-dark">
                      Solicitação registrada
                    </h3>
                    <p className="text-ink-muted text-sm max-w-md mx-auto leading-relaxed">
                      Recebemos suas informações com segurança. Nossa equipe de engenharia analisará o contexto e retornará em breve.
                    </p>
                  </div>
                  <Button onClick={() => setState('idle')} variant="outline" size="md">
                    Enviar nova solicitação
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
                  <div className="border-b border-surface-border pb-4 flex items-center justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-display font-bold text-dark">
                        Iniciar diagnóstico de projeto
                      </h3>
                      <p className="text-xs text-ink-muted mt-1">
                        Para sistemas proprietários, IA aplicada, automação ou plataformas digitais.
                      </p>
                    </div>
                    <span className="text-[11px] font-mono text-primary font-semibold hidden sm:inline">
                      24H ÚTEIS
                    </span>
                  </div>

                  <Input
                    label="Nome Completo"
                    placeholder="Ex: Leonardo Freire"
                    error={errors.full_name?.message}
                    {...register('full_name')}
                  />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      label="E-mail Corporativo"
                      type="email"
                      placeholder="contato@empresa.com.br"
                      error={errors.email?.message}
                      {...register('email')}
                    />
                    <Input
                      label="WhatsApp / Telefone"
                      placeholder="(11) 99999-9999"
                      error={errors.phone?.message}
                      {...register('phone')}
                    />
                  </div>

                  <div className="space-y-1.5 text-left">
                    <label
                      htmlFor="lead-message"
                      className="block text-xs font-semibold uppercase tracking-wider text-ink-muted"
                    >
                      Escopo ou Desafio Operacional
                    </label>
                    <textarea
                      id="lead-message"
                      placeholder="Descreva o sistema, agente autônomo, integração ou plataforma digital que sua empresa precisa estruturar..."
                      className="w-full h-28 rounded-lg border border-surface-border bg-surface px-4 py-3 text-sm text-dark placeholder:text-zinc-400 focus-visible:outline-none focus-visible:border-dark focus-visible:ring-2 focus-visible:ring-primary/15 transition-colors resize-none"
                      {...register('message')}
                    />
                  </div>

                  {state === 'error' && (
                    <div
                      role="alert"
                      className="p-4 bg-primary-soft border border-primary-border rounded-lg flex items-center gap-3 text-dark text-sm"
                    >
                      <AlertCircle className="w-5 h-5 text-primary shrink-0" />
                      <p>Não foi possível registrar o envio agora. Tente novamente ou chame no WhatsApp.</p>
                    </div>
                  )}

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full"
                    isLoading={state === 'loading'}
                  >
                    Solicitar Diagnóstico Arquitetural
                    <ArrowUpRight className="ml-2 w-4 h-4" />
                  </Button>

                  <p className="text-[11px] text-center text-ink-subtle leading-relaxed">
                    Ao enviar, você concorda com nossa Política de Privacidade para contato comercial.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
