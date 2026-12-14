import { useRef, useState } from 'react';
import { attributionForLead, measure } from '@/src/lib/measurement';

export function useLeadSubmission<T>(form: 'diagnostico' | 'orcamento' | 'contato', reset: () => void) {
  const [state, setState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const inFlight = useRef(false);
  const started = useRef(false);
  const lastAttempt = useRef<{ payload: string; id: string } | null>(null);

  function startForm() {
    if (started.current) return;
    started.current = true;
    measure('form_start', { form });
  }

  async function submit(data: T) {
    if (inFlight.current) return;
    inFlight.current = true;
    setState('loading');
    try {
      const payload = JSON.stringify(data);
      const previous = lastAttempt.current;
      const retry = previous?.payload === payload;
      const submissionId = retry ? previous.id : crypto.randomUUID();
      lastAttempt.current = { payload, id: submissionId };
      startForm();
      if (!retry) measure('form_submit', { form });

      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, form, submissionId, attribution: attributionForLead() }),
        signal: AbortSignal.timeout(15_000),
      });
      const result = await response.json();
      if (!response.ok || result.persisted !== true || typeof result.id !== 'string') {
        setErrorMessage(response.status === 429
          ? 'Muitas tentativas recentes. Aguarde alguns minutos e tente novamente.'
          : 'Não foi possível registrar o envio agora. Tente novamente em instantes.');
        setState('error');
        return;
      }
      if (response.status === 201) measure('generate_lead', { form });
      lastAttempt.current = null;
      started.current = false;
      reset();
      setState('success');
    } catch {
      setErrorMessage('Não foi possível confirmar o envio. Confira sua conexão e tente novamente.');
      setState('error');
    } finally {
      inFlight.current = false;
    }
  }
  return { state, errorMessage, submit, startForm, startAgain: () => setState('idle') };
}
