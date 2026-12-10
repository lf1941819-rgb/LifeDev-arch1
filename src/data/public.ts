import { submitLead as saveContactLead } from '@/src/lib/supabase';

interface LeadFormData {
  full_name: string;
  email: string;
  phone: string;
  company?: string;
  project_type?: string;
  budget_range?: string;
  message?: string;
}

export async function submitLead(lead: LeadFormData) {
  const message = [
    lead.message,
    lead.budget_range && `Faixa de investimento: ${lead.budget_range}`,
  ].filter(Boolean).join('\n\n');

  const { error } = await saveContactLead({
    name: lead.full_name,
    email: lead.email,
    whatsapp: lead.phone,
    company: lead.company,
    service_interest: lead.project_type,
    message,
  });

  if (error) throw error;
}
