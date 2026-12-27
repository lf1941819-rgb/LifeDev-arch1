import { BLOG_POSTS, SERVICES } from '../constants';

export const SITE_ORIGIN = 'https://www.lifedevtech.com.br';

export interface RouteSeoEntry {
  path: string;
  title: string;
  description: string;
  robots: 'index, follow' | 'noindex, nofollow';
  canonical?: string;
  ogType?: 'website' | 'article';
}

const STATIC_ROUTE_SEO: Record<string, Omit<RouteSeoEntry, 'path' | 'canonical' | 'robots' | 'ogType'>> = {
  '/': {
    title: 'Agentes de IA e Software sob Medida | Life DevTech',
    description:
      'Acordou e perdeu um lead da madrugada? Criamos agentes de IA que atendem, registram contatos e encaminham oportunidades conforme suas regras.',
  },
  '/solucoes': {
    title: 'Automação com IA para Empresas | Life DevTech',
    description:
      'Equipe exausta de repetir tarefas e cliente esperando? Desenvolvemos automação com IA para agilizar atendimento e conectar processos.',
  },
  '/servicos': {
    title: 'Desenvolvimento de Software sob Medida | Life DevTech',
    description:
      'Já pagou por software que ninguém usa? Criamos sistemas web, automações e plataformas sob medida para a realidade da sua empresa.',
  },
  '/servicos/automacoes': {
    title: 'Automação de Processos e Agentes de IA | Life DevTech',
    description:
      'Cansou de copiar, colar e conferir tudo de novo? Automatizamos processos com agentes de IA, integrações e registros de execução.',
  },
  '/servicos/sistemas-web': {
    title: 'Sistemas Web sob Medida | Life DevTech',
    description:
      'Abriu a planilha sem saber se o número está certo? Desenvolvemos sistemas web sob medida com dados centralizados e acesso por perfil.',
  },
  '/servicos/paineis-admin': {
    title: 'Painéis Administrativos para Empresas | Life DevTech',
    description:
      'Descobriu tarde demais que perdeu um lead? Criamos painéis administrativos para acompanhar contatos, etapas e indicadores da operação.',
  },
  '/servicos/sites-profissionais': {
    title: 'Criação de Sites Profissionais | Life DevTech',
    description:
      'Recebe indicação, mas ninguém chama depois de visitar seu site? Criamos sites profissionais claros, responsivos e preparados para captar contatos.',
  },
  '/servicos/landing-pages': {
    title: 'Criação de Landing Page | Life DevTech',
    description:
      'Pagou pelo clique e ninguém deixou contato? Criamos landing pages com oferta focada, formulário e integração ao CRM ou WhatsApp.',
  },
  '/servicos/ecommerce': {
    title: 'Desenvolvimento de E-commerce | Life DevTech',
    description:
      'Cliente cansou de esperar resposta para comprar? Desenvolvemos e-commerce com catálogo, checkout integrado e gestão de pedidos.',
  },
  '/portfolio': {
    title: 'Portfólio de Projetos de Software e IA | Life DevTech',
    description:
      'Medo de investir e receber só promessas? Conheça projetos e arquiteturas de software, IA, CRM e checkout da Life DevTech.',
  },
  '/sobre': {
    title: 'Sobre a Life DevTech — Engenharia de Software | Life DevTech',
    description:
      'Cansou de projetos sem responsabilidade técnica? Conheça a Life DevTech, unidade de engenharia de software, IA e automação.',
  },
  '/blog': {
    title: 'Blog de Tecnologia, IA e Engenharia | Life DevTech',
    description:
      'Não sabe em quem acreditar quando o assunto é IA? Leia análises práticas de engenharia, software e automação da Life DevTech.',
  },
  '/processo': {
    title: 'Processo de Desenvolvimento de Software | Life DevTech',
    description:
      'Medo de começar um sistema e o custo nunca fechar? Conheça nosso processo de diagnóstico, escopo, desenvolvimento e homologação.',
  },
  '/planos': {
    title: 'Planos e Modelos de Contratação | Life DevTech',
    description:
      'Receio de contratar sem saber o que está incluído? Compare os modelos de contratação e defina escopo, prazo e investimento antes de começar.',
  },
  '/orcamento': {
    title: 'Orçamento de Software sob Medida | Life DevTech',
    description:
      'O trabalho manual está drenando sua equipe e você não sabe quanto custa resolver? Solicite diagnóstico e orçamento de software sob medida.',
  },
  '/legal/privacidade': {
    title: 'Política de Privacidade e Cookies | Life DevTech',
    description:
      'Entenda como a Life DevTech trata dados pessoais, cookies, finalidades, retenção e direitos dos titulares.',
  },
  '/legal/termos': {
    title: 'Termos de Uso | Life DevTech',
    description:
      'Consulte os termos de uso do site e as condições aplicáveis à utilização das informações e serviços da Life DevTech.',
  },
};

const VALID_SERVICE_SLUGS = new Set(SERVICES.map((service) => service.slug));

function normalizePathname(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  const normalized = pathname.replace(/\/+$/, '');
  return normalized || '/';
}

export function buildCanonicalUrl(pathname: string): string {
  const normalized = normalizePathname(pathname);
  return normalized === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${normalized}`;
}

export function resolveRouteSeo(pathname: string): RouteSeoEntry {
  const normalized = normalizePathname(pathname);

  if (normalized === '/admin' || normalized.startsWith('/admin/')) {
    return {
      path: normalized,
      title: 'Painel Administrativo | Life DevTech',
      description: 'Área administrativa restrita da Life DevTech.',
      robots: 'noindex, nofollow',
      ogType: 'website',
    };
  }

  if (normalized === '/pagamento') {
    return {
      path: normalized,
      title: 'Pagamento | Life DevTech',
      description: 'Ambiente de pagamento e confirmação de pedido da Life DevTech.',
      robots: 'noindex, nofollow',
      ogType: 'website',
    };
  }

  if (normalized.startsWith('/servicos/')) {
    const slug = normalized.slice('/servicos/'.length);
    if (VALID_SERVICE_SLUGS.has(slug)) {
      const staticEntry = STATIC_ROUTE_SEO[normalized];
      if (staticEntry) {
        return {
          path: normalized,
          ...staticEntry,
          robots: 'index, follow',
          canonical: buildCanonicalUrl(normalized),
          ogType: 'website',
        };
      }
    }
    return {
      path: normalized,
      title: 'Serviço não encontrado | Life DevTech',
      description: 'O serviço solicitado não foi encontrado na plataforma da Life DevTech.',
      robots: 'noindex, nofollow',
      ogType: 'website',
    };
  }

  if (normalized.startsWith('/blog/')) {
    const slug = normalized.slice('/blog/'.length);
    // Fonte pública atual permanece estática (BLOG_POSTS) até a integração independente admin->blog.
    const post = BLOG_POSTS.find((item) => item.slug === slug && item.status === 'published');
    if (post) {
      return {
        path: normalized,
        title: `${post.title} | Life DevTech`,
        description: post.excerpt,
        robots: 'index, follow',
        canonical: buildCanonicalUrl(normalized),
        ogType: 'article',
      };
    }
    return {
      path: normalized,
      title: 'Artigo não encontrado | Life DevTech',
      description: 'O artigo solicitado não foi encontrado no blog da Life DevTech.',
      robots: 'noindex, nofollow',
      ogType: 'website',
    };
  }

  const staticEntry = STATIC_ROUTE_SEO[normalized];
  if (staticEntry) {
    return {
      path: normalized,
      ...staticEntry,
      robots: 'index, follow',
      canonical: buildCanonicalUrl(normalized),
      ogType: 'website',
    };
  }

  return {
    path: normalized,
    title: 'Página não encontrada | Life DevTech',
    description: 'O endereço acessado não existe ou foi reorganizado na plataforma da Life DevTech.',
    robots: 'noindex, nofollow',
    ogType: 'website',
  };
}

function upsertMetaTag(attribute: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function removeMetaTag(attribute: 'name' | 'property', key: string) {
  const element = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (element) {
    element.remove();
  }
}

export function applySeoToDocument(entry: RouteSeoEntry) {
  document.title = entry.title;
  upsertMetaTag('name', 'description', entry.description);
  upsertMetaTag('name', 'robots', entry.robots);
  upsertMetaTag('property', 'og:title', entry.title);
  upsertMetaTag('property', 'og:description', entry.description);
  upsertMetaTag('property', 'og:type', entry.ogType ?? 'website');

  const existingCanonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (entry.canonical) {
    if (existingCanonical) {
      existingCanonical.setAttribute('href', entry.canonical);
    } else {
      const link = document.createElement('link');
      link.setAttribute('rel', 'canonical');
      link.setAttribute('href', entry.canonical);
      document.head.appendChild(link);
    }
    upsertMetaTag('property', 'og:url', entry.canonical);
  } else {
    if (existingCanonical) {
      existingCanonical.remove();
    }
    removeMetaTag('property', 'og:url');
  }
}

/** Public indexable routes; shared by the production prerender and route SEO. */
export function publicSeoPaths(): string[] {
  return [...Object.keys(STATIC_ROUTE_SEO), ...BLOG_POSTS.filter(post => post.status === 'published').map(post => `/blog/${post.slug}`)];
}
