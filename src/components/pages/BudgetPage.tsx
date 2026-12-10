import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/src/components/ui/Button';
import { Input } from '@/src/components/ui/Input';
import { submitLead } from '@/src/data/public';
import {
  CheckCircle2,
  AlertCircle,
  ArrowUpRight,
  MessageCircle,
  Mail,
  ShieldCheck,
  Layers,
  Clock,
} from 'lucide-react';
import { usePublicSite } from '@/src/components/layouts/PublicLayout';

const budgetSchema = z.object({
  full_name: z.string().min(3, 'Nome Completo é obrigatório'),
  email: z.string().email('E-mail corporativo inválido'),
  phone: z.string().min(10, 'WhatsApp válido necessário'),
  company: z.string().min(2, 'Nome da Empresa é necessário'),
  project_type: z.string().min(1, 'Selecione o tipo de projeto'),
  budget_range: z.string().min(1, 'Selecione uma faixa de investimento'),
  message: z.string().min(10, 'Conte-nos um pouco mais sobre o projeto'),
});

type BudgetFormValues = z.infer<typeof budgetSchema>;

export function BudgetPage() {
  const { contactEmail, whatsappUrl } = usePublicSite();
  const [state, setState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<BudgetFormValues>({
    resolver: zodResolver(budgetSchema),
    defaultValues: {
      project_type: '',
      budget_range: '',
    },
  });

  const onSubmit = async (data: BudgetFormValues) => {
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
    <div className="bg-surface-low min-h-screen py-16 lg:py-24 arch-grid-light">
      <div className="section-container">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Briefing Column */}
          <div className="lg:col-span-5 space-y-10">
            <div className="space-y-5">
              <span className="editorial-kicker">
                <span className="w-2 h-2 bg-primary inline-block" aria-hidden="true" />
                Entrada Técnica &amp; Orçamento
              </span>
              <h1 className="text-4xl lg:text-5xl font-display font-bold leading-[1.06] text-dark">
                Estruture sua arquitetura de IA, agentes ou sistema próprio.
              </h1>
              <p className="text-ink-muted text-base lg:text-lg leading-relaxed">
                Descreva o contexto operacional da sua empresa. Avaliamos os requisitos de engenharia, integrações e automação para entregar uma proposta técnica em até 24 horas úteis.
              </p>
            </div>

            <div className="bg-surface border border-surface-border rounded-xl divide-y divide-surface-border">
              {[
                {
                  icon: Layers,
                  title: 'Arquitetura & IA aplicada ao negócio',
                  desc: 'Agentes autônomos, modelos especializados e sistemas proprietários desenhados para resolver gargalos reais.',
                },
                {
                  icon: Clock,
                  title: 'Escopo modular e previsível',
                  desc: 'Entregas organizadas por marcos técnicos com transparência de cronograma e investimento.',
                },
                {
                  icon: ShieldCheck,
                  title: 'Engenharia segura e auditável',
                  desc: 'Código proprietário em TypeScript, bancos relacionais e integrações documentadas via API.',
                },
              ].map((item, i) => (
                <div key={i} className="p-5 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-surface-low border border-surface-border flex items-center justify-center shrink-0 text-dark">
                    <item.icon className="w-4 h-4 text-primary" />
                  </div>
                  <div className="space-y-1">
                    <h2 className="text-sm font-display font-bold text-dark">{item.title}</h2>
                    <p className="text-xs text-ink-muted leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-dark text-white rounded-xl p-6 border border-graphite-border space-y-4">
              <div className="space-y-1">
                <span className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                  Canal Direto
                </span>
                <h3 className="text-lg font-display font-bold text-white">
                  Prefere alinhar requisitos pelo WhatsApp?
                </h3>
              </div>
              <div className="flex flex-col gap-3">
                <Button asChild variant="primary" size="md" className="w-full">
                  <a href={whatsappUrl} target="_blank" rel="noreferrer">
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Iniciar Conversa no WhatsApp

                  </a>
                </Button>
                <a
                  href={`mailto:${contactEmail}`}
                  className="inline-flex items-center justify-center gap-2 text-xs font-mono text-zinc-300 hover:text-white py-1.5 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-primary" />
                  <span>{contactEmail}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            <div className="bg-surface rounded-xl p-6 sm:p-10 border border-surface-border shadow-[var(--shadow-card)]">
              {state === 'success' ? (
                <div className="py-16 text-center space-y-6">
                  <div className="w-16 h-16 bg-primary-soft text-primary rounded-xl flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div className="space-y-2">
                    <h2 className="text-2xl lg:text-3xl font-display font-bold text-dark">
                      Solicitação recebida com sucesso
                    </h2>
                    <p className="text-ink-muted text-sm max-w-md mx-auto leading-relaxed">
                      Um especialista da Life DevTech analisará os requisitos enviados e retornará com os próximos passos para o diagnóstico técnico.
                    </p>
                  </div>
                  <Button onClick={() => setState('idle')} variant="outline" size="md">
                    Enviar nova solicitação
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
                  <div className="border-b border-surface-border pb-5">
                    <h2 className="text-2xl font-display font-bold text-dark">
                      Briefing de Projeto
                    </h2>
                    <p className="text-xs text-ink-muted mt-1">
                      Todas as informações são tratadas de forma confidencial.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <Input
                      label="Nome Completo"
                      placeholder="Ex: Leonardo Freire"
                      error={errors.full_name?.message}
                      {...register('full_name')}
                    />
                    <Input
                      label="E-mail Corporativo"
                      type="email"
                      placeholder="seu@empresa.com.br"
                      error={errors.email?.message}
                      {...register('email')}
                    />
                    <Input
                      label="WhatsApp"
                      placeholder="(11) 99999-9999"
                      error={errors.phone?.message}
                      {...register('phone')}
                    />
                    <Input
                      label="Empresa / Organização"
                      placeholder="Nome da sua empresa"
                      error={errors.company?.message}
                      {...register('company')}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-1.5 text-left">
                      <label
                        htmlFor="project_type"
                        className="block text-xs font-semibold uppercase tracking-wider text-ink-muted"
                      >
                        Tipo de Solução
                      </label>
                      <select
                        id="project_type"
                        className="flex h-12 w-full rounded-lg border border-surface-border bg-surface px-4 py-2 text-sm text-dark focus-visible:outline-none focus-visible:border-dark focus-visible:ring-2 focus-visible:ring-primary/15 appearance-none bg-no-repeat bg-[right_1rem_center]"
                        style={{
                          backgroundImage:
                            'url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%2309090B\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3e%3cpolyline points=\'6 9 12 15 18 9\'%3e%3c/polyline%3e%3c/svg%3e")',
                          backgroundSize: '1.1em',
                        }}
                        {...register('project_type')}
                      >
                        <option value="">Selecione...</option>
                        <option value="site-institucional">Site Institucional Premium</option>
                        <option value="landing-page">Landing Page de Conversão</option>
                        <option value="ecommerce">E-commerce &amp; Plataforma de Vendas</option>
                        <option value="sistema-web">Sistema Web Customizado</option>
                        <option value="automacao-ia">Automação &amp; Inteligência Artificial</option>
                        <option value="outros">Outro Escopo Tecnológico</option>
                      </select>
                      {errors.project_type && (
                        <p className="text-xs font-medium text-primary" role="alert">
                          {errors.project_type.message}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5 text-left">
                      <label
                        htmlFor="budget_range"
                        className="block text-xs font-semibold uppercase tracking-wider text-ink-muted"
                      >
                        Investimento Estimado
                      </label>
                      <select
                        id="budget_range"
                        className="flex h-12 w-full rounded-lg border border-surface-border bg-surface px-4 py-2 text-sm text-dark focus-visible:outline-none focus-visible:border-dark focus-visible:ring-2 focus-visible:ring-primary/15 appearance-none bg-no-repeat bg-[right_1rem_center]"
                        style={{
                          backgroundImage:
                            'url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%2309090B\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3e%3cpolyline points=\'6 9 12 15 18 9\'%3e%3c/polyline%3e%3c/svg%3e")',
                          backgroundSize: '1.1em',
                        }}
                        {...register('budget_range')}
                      >
                        <option value="">Selecione...</option>
                        <option value="1.5-5k">R$ 1.500 - R$ 5.000</option>
                        <option value="5-15k">R$ 5.000 - R$ 15.000</option>
                        <option value="15-50k">R$ 15.000 - R$ 50.000</option>
                        <option value="50k+">Acima de R$ 50.000</option>
                      </select>
                      {errors.budget_range && (
                        <p className="text-xs font-medium text-primary" role="alert">
                          {errors.budget_range.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-1.5 text-left">
                    <label
                      htmlFor="budget-message"
                      className="block text-xs font-semibold uppercase tracking-wider text-ink-muted"
                    >
                      Objetivos e Requisitos
                    </label>
                    <textarea
                      id="budget-message"
                      placeholder="Explique o problema que deseja resolver, integrações necessárias, prazo esperado ou referências operacionais..."
                      className="w-full h-36 rounded-lg border border-surface-border bg-surface px-4 py-3 text-sm text-dark placeholder:text-zinc-400 focus-visible:outline-none focus-visible:border-dark focus-visible:ring-2 focus-visible:ring-primary/15 transition-colors resize-none"
                      {...register('message')}
                    />
                    {errors.message && (
                      <p className="text-xs font-medium text-primary" role="alert">
                        {errors.message.message}
                      </p>
                    )}
                  </div>

                  {state === 'error' && (
                    <div
                      role="alert"
                      className="p-4 bg-primary-soft border border-primary-border rounded-lg flex items-center gap-3 text-dark text-sm"
                    >
                      <AlertCircle className="w-5 h-5 text-primary shrink-0" />
                      <p>Falha ao registrar sua solicitação. Tente novamente ou utilize o WhatsApp.</p>
                    </div>
                  )}

                  <Button type="submit" size="lg" className="w-full" isLoading={state === 'loading'}>
                    Enviar Solicitação de Orçamento
                    <ArrowUpRight className="ml-2 w-4 h-4" />
                  </Button>

                  <p className="text-center text-xs text-ink-subtle">
                    Seus dados são utilizados exclusivamente para análise técnica e contato comercial da Life DevTech.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
