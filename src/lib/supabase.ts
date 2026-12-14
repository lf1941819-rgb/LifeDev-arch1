import type { LeadAttribution } from './leadAttribution';
/// <reference types="vite/client" />
import type { SupabaseClient } from '@supabase/supabase-js';

let supabaseInstance: Promise<SupabaseClient> | null = null;

export function isSupabaseConfigured() {
  return Boolean(import.meta.env.VITE_SUPABASE_URL?.trim() && import.meta.env.VITE_SUPABASE_ANON_KEY?.trim());
}

async function getSupabase() {
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim();
  const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim();

  if (!supabaseUrl || !supabaseAnonKey) {
    return null;
  }

  if (!supabaseInstance) {
    supabaseInstance = import('@supabase/supabase-js')
      .then(({ createClient }) => createClient(supabaseUrl, supabaseAnonKey))
      .catch((error) => {
        supabaseInstance = null;
        throw error;
      });
  }

  return supabaseInstance;
}

// Auth Services
export const authService = {
  async signIn(email: string, pass: string) {
    const supabase = await getSupabase();
    if (!supabase) return { error: 'Supabase not configured' };
    return await supabase.auth.signInWithPassword({ email, password: pass });
  },
  async signOut() {
    const supabase = await getSupabase();
    if (!supabase) return;
    await supabase.auth.signOut();
  },
  async getSession() {
    const supabase = await getSupabase();
    if (!supabase) return { data: { session: null } };
    return await supabase.auth.getSession();
  },
  async getUser() {
    const supabase = await getSupabase();
    if (!supabase) return { data: { user: null }, error: 'Not configured' };
    return await supabase.auth.getUser();
  },
  async onSignOut(callback: () => void) {
    const supabase = await getSupabase();
    if (!supabase) return () => {};
    const { data: { subscription } } = supabase.auth.onAuthStateChange(event => {
      if (event === 'SIGNED_OUT') callback();
    });
    return () => subscription.unsubscribe();
  },
  async getProfile(userId: string) {
    const supabase = await getSupabase();
    if (!supabase) return { data: null, error: 'Not configured' };
    return await supabase.from('profiles').select('role, is_active').eq('id', userId).maybeSingle();
  }
};

type DashboardLead = {
  id: string;
  name: string;
  email: string;
  company: string | null;
  service_interest: string | null;
  created_at: string;
};

export async function getDashboardData() {
  const supabase = await getSupabase();
  if (!supabase) return null;

  const [leads, newLeads, portfolio, posts] = await Promise.all([
    supabase.from('contact_leads')
      .select('id, name, email, company, service_interest, created_at', { count: 'exact' })
      .order('created_at', { ascending: false })
      .limit(5)
      .returns<DashboardLead[]>(),
    supabase.from('contact_leads').select('id', { count: 'exact', head: true }).eq('status', 'new'),
    supabase.from('portfolio_items').select('id', { count: 'exact', head: true }).eq('entry_kind', 'case'),
    supabase.from('content_posts').select('id', { count: 'exact', head: true }),
  ]);

  return {
    recentLeads: leads.error ? null : leads.data,
    totalLeads: leads.error ? null : leads.count,
    newLeads: newLeads.error ? null : newLeads.count,
    projects: portfolio.error ? null : portfolio.count,
    posts: posts.error ? null : posts.count,
  };
}

type LeadSubmission = {
  name: string;
  email: string;
  whatsapp: string;
  company?: string;
  service_interest?: string;
  message?: string;
};

// The insert returns no lead data. Only the HTTP confirmation is public.
export async function submitLead(data: LeadSubmission) {
  const supabase = await getSupabase();
  if (!supabase) {
    return { error: 'Supabase not configured' };
  }
  const result = await supabase.from('contact_leads').insert({
    name: data.name.trim(),
    email: data.email.trim(),
    whatsapp: data.whatsapp.trim(),
    company: data.company?.trim() || null,
    service_interest: data.service_interest?.trim() || null,
    message: data.message?.trim() || null,
    source: window.location.hostname,
  });
  return { error: result.error ?? (result.status === 201 ? null : 'Lead write was not confirmed') };
}

export type CrmLead = DashboardLead & {
  whatsapp: string | null;
  message: string | null;
  status: 'new' | 'contacted' | 'closed' | 'archived';
  source: string | null;
  attribution: LeadAttribution | null;
};

export async function getLeads() {
  const supabase = await getSupabase();
  if (!supabase) return { data: [], error: 'Not configured' };
  return await supabase.from('contact_leads')
    .select('id, name, email, company, whatsapp, service_interest, message, source, status, created_at, attribution')
    .order('created_at', { ascending: false }).order('id').returns<CrmLead[]>();
}

export async function updateLeadStatus(id: string, status: string) {
  const supabase = await getSupabase();
  if (!supabase) return { error: 'Not configured' };
  return await supabase.from('contact_leads').update({ status }).eq('id', id).select('id').single();
}

// Portfolio Services
export async function getPortfolioItems() {
  const supabase = await getSupabase();
  if (!supabase) return { data: [], error: 'Not configured' };
  return await supabase.from('portfolio_items').select('*').order('created_at', { ascending: false });
}

export async function upsertPortfolioItem(item: any) {
  const supabase = await getSupabase();
  if (!supabase) return { error: 'Not configured' };
  return await supabase.from('portfolio_items').upsert([item]).select('id').single();
}

export async function deletePortfolioItem(id: string) {
  const supabase = await getSupabase();
  if (!supabase) return { error: 'Not configured' };
  return await supabase.from('portfolio_items').delete().eq('id', id);
}

// Posts Services
export async function getPosts() {
  const supabase = await getSupabase();
  if (!supabase) return { data: [], error: 'Not configured' };
  return await supabase.from('content_posts').select('*').order('created_at', { ascending: false });
}

export async function upsertPost(post: any) {
  const supabase = await getSupabase();
  if (!supabase) return { error: 'Not configured' };
  return await supabase.from('content_posts').upsert([post]).select('id').single();
}

export async function deletePost(id: string) {
  const supabase = await getSupabase();
  if (!supabase) return { error: 'Not configured' };
  return await supabase.from('content_posts').delete().eq('id', id);
}

// Storage Services
export async function uploadImage(file: File, bucket: string) {
  const supabase = await getSupabase();
  if (!supabase) return { error: 'Not configured' };

  const fileExt = file.name.split('.').pop();
  const fileName = `${Math.random().toString(36).substring(2)}.${fileExt}`;
  const filePath = `${fileName}`;

  const { data, error } = await supabase.storage
    .from(bucket)
    .upload(filePath, file);

  if (error) return { error: error.message };

  const { data: { publicUrl } } = supabase.storage
    .from(bucket)
    .getPublicUrl(filePath);

  return { publicUrl };
}

// Settings Services
export async function getSiteSettings() {
  const supabase = await getSupabase();
  if (!supabase) return { data: null, error: 'Not configured' };
  return await supabase.from('site_settings').select('*').maybeSingle();
}

export async function updateSiteSettings(settings: any) {
  const supabase = await getSupabase();
  if (!supabase) return { error: 'Not configured' };
  // settings.id is true in the singleton pattern
  return await supabase.from('site_settings').upsert({ ...settings, id: true }).select('id').single();
}

export type AdminOrder = {
  id: string;
  status: string;
  total_amount: number;
  currency: string;
  payment_provider: string;
  created_at: string;
};

export type AdminAuditEvent = {
  id: string;
  entity: string;
  record_id: string;
  action: string;
  created_at: string;
};

export async function getAdminOrders(from: number, to: number) {
  const supabase = await getSupabase();
  if (!supabase) return { data: null, count: null, error: 'Not configured' };
  return await supabase.from('orders')
    .select('id, status, total_amount, currency, payment_provider, created_at', { count: 'exact' })
    .order('created_at', { ascending: false }).order('id').range(from, to).returns<AdminOrder[]>();
}

export async function getAdminAuditEvents(from: number, to: number) {
  const supabase = await getSupabase();
  if (!supabase) return { data: null, count: null, error: 'Not configured' };
  return await supabase.from('audit_logs')
    .select('id, entity, record_id, action, created_at', { count: 'exact' })
    .order('created_at', { ascending: false }).order('id').range(from, to).returns<AdminAuditEvent[]>();
}
