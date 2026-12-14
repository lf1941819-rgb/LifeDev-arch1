import { formatArticleDate } from '@/src/lib/utils';
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { Button } from '@/src/components/ui/Button';
import { ResilientImage } from '@/src/components/ui/ResilientImage';
import { LeadCaptureSection } from '@/src/components/sections/LeadCaptureSection';
import {
  ARCHITECTURE_SHOWCASES,
  BLOG_POSTS,
  BRAND_ASSETS,
} from '@/src/constants';

export function PortfolioPage() {
  const [filter, setFilter] = useState<
    'Todos' | 'IA & Agentes' | 'Sistemas Proprietários' | 'Infraestrutura Digital'
  >('Todos');

  const categories: Array<
    'Todos' | 'IA & Agentes' | 'Sistemas Proprietários' | 'Infraestrutura Digital'
  > = ['Todos', 'Sistemas Proprietários', 'IA & Agentes', 'Infraestrutura Digital'];

  const items =
    filter === 'Todos'
      ? ARCHITECTURE_SHOWCASES
      : ARCHITECTURE_SHOWCASES.filter((item) => item.category === filter);

  return (
    <div>
      <section className="bg-dark text-white border-b border-graphite-border py-16 lg:py-24 arch-grid-dark">
        <div className="section-container space-y-8">
          <div className="space-y-4 max-w-3xl">
            <span className="editorial-kicker-dark">
              <span className="w-2 h-2 bg-primary inline-block" aria-hidden="true" />
              Ativos Digitais &amp; Dossiês de Arquitetura
            </span>
            <h1 className="text-4xl lg:text-6xl font-display font-extrabold text-white leading-[1.05]">
              Sistemas, motores de IA e plataformas construídas para operar.
            </h1>
            <p className="text-lg text-zinc-300 leading-relaxed">
              Cada ativo abaixo representa uma arquitetura real de produto e engenharia: unindo inteligência operacional, automação por APIs e infraestrutura comercial escalável.
            </p>
          </div>

          <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-graphite border border-graphite-border rounded-lg">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  filter === cat
                    ? 'bg-primary text-white'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-surface-low border-b border-surface-border">
        <div className="section-container space-y-8">
          {items.map((item) => (
            <div
              key={item.id}
              className="bg-surface border border-surface-border rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch shadow-[var(--shadow-card)]"
            >
              <div className="lg:col-span-5 bg-dark">
                <ResilientImage
                  src={item.image}
                  alt={item.title}
                  fallbackTitle={item.title}
                  className="h-full min-h-[260px]"
                />
              </div>

              <div className="lg:col-span-7 p-8 lg:p-10 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono border-b border-surface-border pb-3">
                    <span className="text-primary font-semibold tabular-metrics">
                      {item.code} · {item.typeLabel}
                    </span>
                    <span className="text-ink-subtle">{item.category}</span>
                  </div>
                  <h2 className="text-2xl lg:text-3xl font-display font-bold text-dark">
                    {item.title}
                  </h2>
                  <p className="text-sm font-semibold text-dark">{item.subtitle}</p>
                  <p className="text-sm lg:text-base text-ink-muted leading-relaxed">
                    {item.summary}
                  </p>
                  <ul className="space-y-2 pt-2">
                    {item.capabilities.map((cap, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-dark">
                        <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-5 border-t border-surface-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <span className="text-xs font-mono text-ink-subtle">{item.stack}</span>
                  <Button asChild variant="primary" size="md">
                    <Link to="/orcamento">
                      Implantar Arquitetura Similar
                      <ArrowUpRight className="ml-1.5 w-4 h-4" />

                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <LeadCaptureSection />
    </div>
  );
}

export function AboutPage() {
  return (
    <div>
      <section className="bg-dark text-white border-b border-graphite-border py-16 lg:py-24 arch-grid-dark">
        <div className="section-container space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-6">
              <span className="editorial-kicker-dark">
                <span className="w-2 h-2 bg-primary inline-block" aria-hidden="true" />
                Sobre a Life DevTech
              </span>
              <h1 className="text-4xl lg:text-6xl font-display font-extrabold text-white leading-[1.05]">
                Tecnologia proprietária e inteligência aplicada para operações reais.
              </h1>
              <p className="text-lg text-zinc-300 leading-relaxed">
                A Life DevTech atua como laboratório e núcleo de engenharia voltado à construção de sistemas proprietários, agentes autônomos, modelos especializados de IA e infraestrutura digital de alto nível para organizações.
              </p>
            </div>
            <div className="lg:col-span-5 bg-graphite border border-graphite-border rounded-xl p-7 space-y-4">
              <span className="text-xs font-mono uppercase tracking-wider text-primary font-semibold">
                Ecossistema Hub LE FREIRE
              </span>
              <h2 className="text-xl font-display font-bold text-white">
                Visão técnica, estratégica e de produto
              </h2>
              <p className="text-sm text-zinc-300 leading-relaxed">
                A Life DevTech integra o ecossistema do Hub LE FREIRE mantendo identidade, operação e engenharia independentes — unindo arquitetura computacional, design de produto e impacto comercial mensurável.
              </p>
            </div>
          </div>

          <ResilientImage
            src={BRAND_ASSETS.aboutStudio}
            alt="Ambiente corporativo e núcleo de engenharia Life DevTech"
            fallbackTitle="LIFE DEVTECH · Tecnologia Aplicada"
            className="aspect-[16/9] max-h-[520px] w-full rounded-xl border border-graphite-border"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
            {[
              {
                code: '01',
                title: 'Engenharia Proprietária',
                desc: 'Projetamos código, bancos de dados e integrações sob medida para que a empresa detenha controle real sobre sua tecnologia.',
              },
              {
                code: '02',
                title: 'Inteligência Aplicada',
                desc: 'Conectamos agentes autônomos e modelos de IA diretamente aos fluxos de negócio, eliminando atritos manuais sem perder governança.',
              },
              {
                code: '03',
                title: 'Produto & Resultado',
                desc: 'Cada sistema nasce com visão de produto enterprise: interface clara, baixa fricção operacional e sustentabilidade evolutiva.',
              },
            ].map((item) => (
              <div key={item.code} className="arch-card-dark p-7 space-y-3">
                <span className="font-mono text-xs font-semibold text-primary tabular-metrics">
                  {item.code}.
                </span>
                <h3 className="text-xl font-display font-bold text-white">{item.title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="section-container mt-10">
        <ResilientImage
          src={BRAND_ASSETS.agentTeam}
          alt="Lyra, Kronos, Rango, Linda, Gravity e Lara, a equipe de agentes da Life DevTech"
          fallbackTitle="Equipe Life DevTech"
          className="aspect-video rounded-xl border border-surface-border"
        />
      </div>
    </section>

      <LeadCaptureSection />
    </div>
  );
}

export function BlogListPage() {
  return (
    <div>
      <section className="bg-dark text-white border-b border-graphite-border py-16 lg:py-24 arch-grid-dark">
        <div className="section-container space-y-4">
          <span className="editorial-kicker-dark">
            <span className="w-2 h-2 bg-primary inline-block" aria-hidden="true" />
            Insights &amp; Publicações
          </span>
          <h1 className="text-4xl lg:text-6xl font-display font-extrabold text-white">
            Publicações Life DevTech
          </h1>
          <p className="text-lg text-zinc-300 max-w-2xl leading-relaxed">
            Artigos práticos sobre inteligência operacional, sistemas proprietários, arquitetura web e conversão digital.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-surface-low border-b border-surface-border">
        <div className="section-container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BLOG_POSTS.map((post) => (
            <Link
              key={post.id}
              to={`/blog/${post.slug}`}
              className="group arch-card-interactive overflow-hidden flex flex-col justify-between"
            >
              <div>
                <ResilientImage
                  src={post.cover_image}
                  alt={post.title}
                  fallbackTitle={post.title}
                  className="aspect-[16/10] border-b border-surface-border"
                  imgClassName="group-hover:scale-[1.03] transition-transform duration-300"
                />
                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-mono text-ink-subtle tabular-metrics">
                    <span className="text-primary font-semibold">{post.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{formatArticleDate(post.published_at)}</span>
                  </div>
                  <h2 className="text-lg font-display font-bold text-dark group-hover:text-primary transition-colors leading-snug">
                    {post.title}
                  </h2>
                  <p className="text-sm text-ink-muted leading-relaxed line-clamp-2">
                    {post.excerpt}
                  </p>
                </div>
              </div>
              <div className="px-6 pb-6 pt-2 flex items-center text-xs font-semibold text-dark group-hover:text-primary">
                Ler artigo completo
                <ArrowRight className="ml-1.5 w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <LeadCaptureSection />
    </div>
  );
}

export function BlogDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return (
      <section className="section-container py-24 text-center space-y-6">
        <h1 className="text-3xl font-display font-bold text-dark">Artigo não encontrado</h1>
        <Button asChild variant="outline">
          <Link to="/blog">Voltar para o Blog
          </Link>
        </Button>
      </section>
    );
  }

  return (
    <div>
      <article className="bg-surface border-b border-surface-border py-14 lg:py-20">
        <div className="section-container max-w-4xl space-y-8">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-ink-muted hover:text-dark transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Voltar aos artigos</span>
          </Link>

          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-ink-subtle tabular-metrics">
              <span className="text-primary font-semibold">{post.category}</span>
              <span aria-hidden="true">·</span>
              <span>{formatArticleDate(post.published_at)}</span>
              <span aria-hidden="true">·</span>
              <span>Por {post.author}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-dark leading-[1.1]">
              {post.title}
            </h1>
            <p className="text-lg text-ink-muted leading-relaxed">{post.excerpt}</p>
          </div>

          <ResilientImage
            src={post.cover_image}
            alt={post.title}
            fallbackTitle={post.title}
            className="aspect-[16/9] rounded-xl border border-surface-border"
          />

          <div className="space-y-6 text-base lg:text-lg text-dark leading-relaxed pt-2">
            {post.content.split('\n\n').map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="pt-8 border-t border-surface-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <span className="text-sm text-ink-muted">
              Quer aplicar essa arquitetura tecnológica na sua empresa?
            </span>
            <Button asChild variant="primary" size="md">
              <Link to="/orcamento">
                Solicitar Diagnóstico
                <ArrowUpRight className="ml-1.5 w-4 h-4" />

              </Link>
            </Button>
          </div>
        </div>
      </article>

      <LeadCaptureSection />
    </div>
  );
}

export function LegalPage({ type }: { type: 'privacidade' | 'termos' }) {
  const isPrivacy = type === 'privacidade';
  return (
    <section className="py-16 lg:py-24 bg-surface border-b border-surface-border">
      <div className="section-container max-w-3xl space-y-8">
        <div className="space-y-3 border-b border-surface-border pb-6">
          <span className="editorial-kicker">
            <span className="w-2 h-2 bg-primary inline-block" aria-hidden="true" />
            Documentação Legal
          </span>
          <h1 className="text-3xl lg:text-5xl font-display font-bold text-dark">
            {isPrivacy ? 'Política de Privacidade e Cookies' : 'Termos de Uso'}
          </h1>
        </div>

        <div className="space-y-5 text-sm sm:text-base text-ink-muted leading-relaxed">
          {isPrivacy ? (
            <>
              <div className="space-y-2"><h2 className="text-xl font-semibold text-dark">Responsável e contato</h2>
                <p>O controlador dos dados tratados neste site é 66.110.889 LEANDRO VASCONCELOS FREIRE, CNPJ 66.110.889/0001-78, que atua sob o nome comercial Life DevTech. Para questões de privacidade e exercício de direitos, escreva para <a className="underline" href="mailto:lefreiregeranuncios@gmail.com">lefreiregeranuncios@gmail.com</a>.</p>
              </div>
              <div className="space-y-2"><h2 className="text-xl font-semibold text-dark">Dados, finalidades e bases legais</h2>
                <p>Nos formulários de diagnóstico, orçamento e contato, recebemos nome, e-mail, telefone, empresa, assunto e informações sobre o projeto fornecidas pelo visitante. Usamos esses dados para responder à solicitação, avaliar requisitos e preparar proposta, como procedimento preliminar relacionado à contratação solicitado pelo titular (art. 7º, V, da LGPD). Registros exigidos para cumprimento de obrigação legal ou regulatória são tratados nos limites dessa obrigação (art. 7º, II).</p>
                <p>Com consentimento específico para analíticos (art. 7º, I), medimos páginas e interações pelo Google Analytics e armazenamos a origem da campanha e parâmetros de atribuição para associá-los ao lead no CRM quando o formulário for enviado. Nome, e-mail, telefone e conteúdo dos formulários não são enviados nos eventos ao Google Analytics nem ao dataLayer.</p>
              </div>
              <div className="space-y-2"><h2 className="text-xl font-semibold text-dark">Cookies e Medição</h2>
                <p>A Life DevTech registra sua escolha de medição no armazenamento local do navegador até que você a altere ou limpe os dados do navegador. Esse registro é necessário para respeitar sua preferência. A navegação pública não exige cookies analíticos.</p>
                <p>Somente após sua autorização, o Google Tag Manager carrega o Google Analytics 4. Os cookies analíticos _ga (distinguir visitantes) e _ga_9ERBJTBCT3 (manter estado da sessão) são definidos pelo Google Analytics no domínio do site. A duração padrão documentada pelo Google é de até 24 meses para cada um, sujeita às configurações efetivas da propriedade e aos limites do navegador. A atribuição de campanha e o identificador de sessão são mantidos no armazenamento local e de sessão do navegador, respectivamente, e removidos na revogação pelo site.</p>
                <p>Analíticos ficam desativados por padrão. Você pode aceitar, rejeitar, personalizar e revogar a qualquer momento pelo botão “Preferências de medição” no rodapé, gratuitamente. Ao revogar, o site bloqueia novas medições, remove seus registros de atribuição e tenta apagar os cookies analíticos deste domínio. Para solicitar avaliação sobre dados já recebidos, use o contato acima.</p>
              </div>
              <div className="space-y-2"><h2 className="text-xl font-semibold text-dark">Fornecedores e transferências</h2>
                <p>Utilizamos Supabase para armazenar solicitações, Vercel para hospedagem e Google para medição analítica consentida. Conforme o serviço e sua configuração, esses fornecedores podem tratar dados pessoais fora do Brasil. Consulte os documentos oficiais de <a className="underline" href="https://support.google.com/analytics/answer/9012600?hl=pt-BR" target="_blank" rel="noopener noreferrer">Google</a>, <a className="underline" href="https://supabase.com/legal/customer-resources/data-processing-addendum" target="_blank" rel="noopener noreferrer">Supabase</a> e <a className="underline" href="https://vercel.com/legal/dpa" target="_blank" rel="noopener noreferrer">Vercel</a> sobre tratamento e transferências. As disposições contratuais de cada fornecedor são consideradas conforme sua aplicabilidade, sem equiparar automaticamente cláusulas estrangeiras às cláusulas-padrão brasileiras. Eventuais transferências de dados pessoais observam as hipóteses da LGPD e a Resolução CD/ANPD nº 19/2024. Para informações relativas ao tratamento dos seus dados, entre em contato pelo canal indicado acima.</p>
              </div>
              <div className="space-y-2"><h2 className="text-xl font-semibold text-dark">Retenção, segurança e direitos</h2>
                <p>Os dados dos leads são conservados por 180 dias para atendimento e acompanhamento da solicitação. Encerrado esse prazo, são eliminados ou anonimizados, ressalvadas as hipóteses legais de conservação, inclusive obrigações legais e eventual exercício regular de direitos. O acesso aos dados de atendimento é restrito às pessoas autorizadas e usamos controles técnicos da infraestrutura para protegê-los.</p>
                <p>Você pode solicitar confirmação de tratamento, acesso, correção, anonimização, bloqueio ou eliminação de dados desnecessários, portabilidade quando aplicável, informação sobre compartilhamento e possibilidade de não consentir, além de revogar o consentimento e pedir eliminação dos dados tratados com essa base, observadas as exceções legais. Envie a solicitação para <a className="underline" href="mailto:lefreiregeranuncios@gmail.com">lefreiregeranuncios@gmail.com</a>, indicando o direito desejado. Poderemos confirmar sua identidade antes de responder. A revogação da medição também está disponível no rodapé.</p>
              </div>
            </>
          ) : (
            <>
              <p>
                O conteúdo institucional apresentado nesta plataforma tem caráter informativo e comercial sobre os serviços de engenharia de software, sistemas proprietários, automação e inteligência artificial da Life DevTech.
              </p>
              <p>
                Prazos, investimentos e especificações técnicas de cada projeto são formalizados individualmente em proposta comercial após o diagnóstico de requisitos.
              </p>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
