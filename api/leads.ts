import { createHash, randomUUID } from 'node:crypto';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { leadRequestSchema } from '../src/lib/leadSubmission.js';
import { leadAttributionSchema } from '../src/lib/leadAttribution.js';

const maxBodyBytes = 28_000;

function leadIdFor(submissionId: string, lead: object) {
  const hash = createHash('sha256').update(JSON.stringify([submissionId, lead])).digest();
  hash[6] = (hash[6] & 0x0f) | 0x80;
  hash[8] = (hash[8] & 0x3f) | 0x80;
  const hex = hash.subarray(0, 16).toString('hex');
  return [hex.slice(0, 8), hex.slice(8, 12), hex.slice(12, 16), hex.slice(16, 20), hex.slice(20)].join('-');
}

export default async function submitLead(request: IncomingMessage & { body?: unknown }, response: ServerResponse) {
  const requestId = randomUUID();
  response.setHeader('Content-Type', 'application/json');
  response.setHeader('Cache-Control', 'no-store');
  response.setHeader('X-Request-Id', requestId);

  function reply(status: number, outcome: string, id?: string) {
    console.info(JSON.stringify({
      event: 'lead_submission', requestId, at: new Date().toISOString(), outcome, ...(id && { leadId: id }),
    }));
    response.statusCode = status;
    response.end(JSON.stringify(id ? { persisted: true, id } : { error: outcome, requestId }));
  }

  if (request.method !== 'POST') {
    response.setHeader('Allow', 'POST');
    return reply(405, 'metodo');
  }

  const origin = request.headers.origin;
  if (origin) {
    try {
      if (new URL(origin).host !== request.headers.host) return reply(403, 'origem');
    } catch {
      return reply(403, 'origem');
    }
  }

  if (request.headers['content-type']?.split(';')[0].trim().toLowerCase() !== 'application/json') {
    return reply(415, 'formato');
  }
  if (Number(request.headers['content-length']) > maxBodyBytes) return reply(413, 'tamanho');

  let input: unknown;
  try {
    if (request.body !== undefined) {
      const json = typeof request.body === 'string' ? request.body : JSON.stringify(request.body);
      if (Buffer.byteLength(json) > maxBodyBytes) return reply(413, 'tamanho');
      input = JSON.parse(json);
    } else {
      const chunks: Buffer[] = [];
      let bytes = 0;
      for await (const chunk of request.iterator({ destroyOnReturn: false })) {
        const buffer = Buffer.from(chunk);
        bytes += buffer.length;
        if (bytes > maxBodyBytes) {
          request.resume();
          return reply(413, 'tamanho');
        }
        chunks.push(buffer);
      }
      input = JSON.parse(Buffer.concat(chunks).toString('utf8'));
    }
  } catch {
    return reply(400, 'json_invalido');
  }

  const result = leadRequestSchema.safeParse(input);
  if (!result.success) return reply(422, 'validacao');

  const { data } = result;
  const lead = {
    name: data.full_name,
    email: data.email,
    whatsapp: data.phone,
    company: 'company' in data ? data.company || null : null,
    service_interest: data.form === 'orcamento' ? data.project_type
      : data.form === 'contato' ? data.service_interest || null : null,
    message: data.form === 'orcamento' ? `${data.message}\n\nFaixa de investimento: ${data.budget_range}` : data.message || null,
    source: data.form,
  };
  const id = leadIdFor(data.submissionId, lead);
  const attribution = leadAttributionSchema.safeParse((input as { attribution?: unknown }).attribution);
  const url = process.env.VITE_SUPABASE_URL?.trim();
  const key = process.env.VITE_SUPABASE_ANON_KEY?.trim();
  if (!url || !key) return reply(503, 'configuracao');

  try {
    const upstream = await fetch(new URL('/rest/v1/contact_leads', url), {
      method: 'POST',
      headers: { apikey: key, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify({ id, ...lead, attribution: attribution.success ? attribution.data : undefined }),
      signal: AbortSignal.timeout(10_000),
    });
    if (upstream.status === 201) return reply(201, 'persistido', id);
    const failure = await upstream.json().catch(() => null);
    // The primary key is the only unique constraint on contact_leads.
    if (failure?.code === '23505' && failure.message?.includes('"contact_leads_pkey"')) {
      return reply(200, 'ja_persistido', id);
    }
    if (failure?.code === 'PT429' || upstream.status === 429) {
      response.setHeader('Retry-After', '600');
      return reply(429, 'frequencia');
    }
    return reply(502, 'persistencia');
  } catch {
    return reply(502, 'conexao_backend');
  }
}
