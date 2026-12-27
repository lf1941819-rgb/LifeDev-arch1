import { SERVICES } from '@/src/constants';
import {
  attributionPath, campaignFields, campaignSchema, visitorAttributionSchema,
  type AttributionTouch, type Campaign, type LeadAttribution, type VisitorAttribution,
} from './leadAttribution';

const siteOrigin = 'https://www.lifedevtech.com.br';
export const measurementConsentKey = 'ld.measurement.consent.v1';
const visitorKey = 'ld.measurement.origin.v1';
const sessionKey = 'ld.measurement.session.v1';

export type MeasurementConsent = 'granted' | 'denied';
type SiteEvent = 'page_view' | 'view_service' | 'click_cta' | 'form_start' | 'form_submit' | 'generate_lead';
type Form = 'diagnostico' | 'orcamento' | 'contato';
type Cta = 'orcamento' | 'contato' | 'whatsapp';

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

let consent: MeasurementConsent | null = null;
let measurementStarted = false;
let activePage = '';
let activeService = '';
let firstSeen: AttributionTouch | undefined;
let latestSeen: AttributionTouch | undefined;
let visitor: VisitorAttribution | undefined;
let sessionId: string | undefined;

function readLocal(key: string) {
  try { return window.localStorage.getItem(key); } catch { return null; }
}

function retainLocal(key: string, value: string | null) {
  try {
    if (value === null) window.localStorage.removeItem(key);
    else window.localStorage.setItem(key, value);
  } catch {
    // Measurement and lead submission still work when browser storage is unavailable.
  }
}

export function readMeasurementConsent(): MeasurementConsent | null {
  const stored = readLocal(measurementConsentKey);
  return stored === 'granted' || stored === 'denied' ? stored : null;
}

export function isMeasurementPage() {
  if (typeof window === 'undefined') return false;
  if (window.location.origin !== siteOrigin) return false;
  try {
    if (/^\/(?:admin|auth|login)(?:\/|$)/i.test(decodeURIComponent(window.location.pathname))) return false;
  } catch { return false; }
  const authKey = /^(?:access_token|refresh_token|id_token|token_hash|token|code|password|email|phone|telefone|whatsapp|full_name|message)$/i;
  return ![window.location.search, window.location.hash.slice(1)].some(value =>
    Array.from(new URLSearchParams(value).keys()).some(key => authKey.test(key)));
}

function campaignFrom(url: URL, referrer: string): Campaign {
  const campaign: Campaign = {};
  for (const field of campaignFields) {
    const result = campaignSchema.shape[field].safeParse(url.searchParams.get(field) ?? undefined);
    if (result.success && result.data) campaign[field] = result.data;
  }
  if (Object.keys(campaign).length || !referrer) return campaign;
  try {
    const source = new URL(referrer);
    const label = campaignSchema.shape.utm_source.safeParse(source.hostname);
    if (/^https?:$/.test(source.protocol) && source.origin !== url.origin
      && source.hostname.replace(/^www\./, '') !== url.hostname.replace(/^www\./, '') && label.success) {
      return { utm_source: label.data, utm_medium: 'referral' };
    }
  } catch {
    // Referrers omitted or invalid are treated as direct traffic.
  }
  return campaign;
}

function publicPage(pathname: string) {
  const path = attributionPath.safeParse(pathname);
  return path.success ? path.data : '/';
}

function sameCampaign(a: Campaign, b: Campaign) {
  return campaignFields.every(field => a[field] === b[field]);
}

function syncVisitor() {
  if (consent !== 'granted' || !firstSeen) return;
  let saved: VisitorAttribution | undefined;
  try {
    const result = visitorAttributionSchema.safeParse(JSON.parse(readLocal(visitorKey) ?? 'null'));
    if (result.success) saved = result.data;
  } catch {
    // Ignore obsolete or malformed storage.
  }

  const first = saved ?? visitor ?? { first_page: firstSeen.page, first_touch: firstSeen, last_touch: null };
  let last = first.last_touch;
  for (const candidate of [visitor?.last_touch, latestSeen]) {
    if (candidate && (!last || candidate.at > last.at)) last = candidate;
  }
  visitor = { ...first, last_touch: last };
  retainLocal(visitorKey, JSON.stringify(visitor));
}

function layer() {
  return window.dataLayer ??= [];
}

function googleConsent(command: 'default' | 'update', allowed: boolean) {
  const values = {
    analytics_storage: allowed ? 'granted' : 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  };
  // Google reads arguments objects from the same GTM queue.
  function queue(..._command: unknown[]) { layer().push(arguments); }
  queue('consent', command, values);
}

function startMeasurement() {
  if (measurementStarted) return;
  measurementStarted = true;
  googleConsent('default', false);
  googleConsent('update', true);
  layer().push({ ld_analytics_allowed: 'yes', page_location: siteOrigin + reportablePage(), page_referrer: '' });
  layer().push({ 'gtm.start': Date.now(), event: 'gtm.js' });
  const script = document.createElement('script');
  script.id = 'lifedevtech-gtm';
  script.async = true;
  script.referrerPolicy = 'no-referrer';
  script.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-TGNS39L6';
  document.head.append(script);
}

export function setMeasurementConsent(next: MeasurementConsent) {
  if (!isMeasurementPage()) return;
  const wasRunning = measurementStarted;
  if (next === 'granted' && !firstSeen) observePublicPage();
  consent = next;
  retainLocal(measurementConsentKey, next);
  if (next === 'granted') {
    syncVisitor();
    startMeasurement();
    observePublicPage();
    return;
  }

  retainLocal(visitorKey, null);
  try { window.sessionStorage.removeItem(sessionKey); } catch { /* Storage may be disabled. */ }
  visitor = undefined;
  sessionId = undefined;
  firstSeen = undefined;
  latestSeen = undefined;
  if (wasRunning) {
    layer().push({ ld_analytics_allowed: 'no' });
    googleConsent('update', false);
    for (const name of ['_ga', '_ga_9ERBJTBCT3']) {
      document.cookie = `${name}=; Max-Age=0; Path=/; Secure`;
      document.cookie = `${name}=; Max-Age=0; Path=/; Domain=lifedevtech.com.br; Secure`;
    }
    window.location.reload();
  }
}

function serviceFor(pathname: string) {
  return SERVICES.find(service => pathname === `/servicos/${service.slug}`)?.slug ?? '';
}

function reportablePage() {
  const path = window.location.pathname.replace(/\/$/, '') || '/';
  if (serviceFor(path)) return path;
  if (path.startsWith('/blog/')) return '/blog/artigo';
  if (path.startsWith('/servicos/')) return '/servicos';
  const pages = ['/', '/solucoes', '/servicos', '/portfolio', '/sobre', '/processo', '/planos',
    '/orcamento', '/pagamento', '/contato', '/blog', '/legal/privacidade', '/legal/termos'];
  return pages.includes(path) ? path : '/pagina';
}

const knownSources = new Set(['google', 'bing', 'instagram', 'facebook', 'linkedin', 'youtube', 'whatsapp', 'newsletter']);
const knownMedia = new Set(['organic', 'cpc', 'ppc', 'email', 'social', 'referral', 'paid_social', 'display']);

export function measure(event: SiteEvent, options: { form?: Form; cta?: Cta } = {}) {
  if (consent !== 'granted' || !isMeasurementPage()) return false;
  syncVisitor();
  const campaign = visitor?.last_touch?.campaign;
  const source = campaign?.utm_source?.toLowerCase();
  const medium = campaign?.utm_medium?.toLowerCase();
  layer().push({
    event,
    page_location: siteOrigin + reportablePage(),
    page_referrer: '',
    service_category: serviceFor(window.location.pathname.replace(/\/$/, '')) || undefined,
    form_type: options.form,
    cta_type: options.cta,
    campaign_source: source && knownSources.has(source) ? source : undefined,
    campaign_medium: medium && knownMedia.has(medium) ? medium : undefined,
  });
  return true;
}

export function observePublicPage() {
  if (!isMeasurementPage() || consent === 'denied') return;
  const url = new URL(window.location.href);
  const isLanding = !firstSeen;
  const page = publicPage(url.pathname);
  const campaign = campaignFrom(url, isLanding ? document.referrer : '');
  const touch = { page, campaign, at: new Date().toISOString() };
  firstSeen ??= touch;
  if (Object.keys(campaign).length && (!latestSeen || !sameCampaign(campaign, latestSeen.campaign))) latestSeen = touch;
  if (consent !== 'granted') return;
  syncVisitor();

  const route = reportablePage();
  const pageKey = url.pathname.replace(/\/$/, '') || '/';
  if (activePage !== pageKey) {
    activePage = pageKey;
    measure('page_view');
  }
  const service = serviceFor(route);
  if (service && activeService !== service) measure('view_service');
  activeService = service;
}

export function attributionForLead(): LeadAttribution | undefined {
  if (consent !== 'granted' || !isMeasurementPage()) return;
  syncVisitor();
  if (!visitor) return;
  try {
    sessionId ??= window.sessionStorage.getItem(sessionKey) || crypto.randomUUID();
    window.sessionStorage.setItem(sessionKey, sessionId);
  } catch {
    // Session storage is optional, even for visitors who grant measurement.
    sessionId = undefined;
  }
  return { ...visitor, conversion_page: publicPage(window.location.pathname), session_id: sessionId };
}
