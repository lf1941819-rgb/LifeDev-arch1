import { useRef, useState } from 'react';

export function useLeadSubmission<T>(form: 'diagnostico' | 'orcamento' | 'contato', reset: () => void) {
  const [state, setState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const inFlight = useRef(false);
  const lastAttempt = useRef<{ payload: string; id: string } | null>(null);

  async function submit(data: T) {
    if (inFlight.current) return;
    inFlight.current = true;
    setState('loading');
    try {
      const payload = JSON.stringify(data);
      const submissionId = lastAttempt.current?.payload === payload
        ? lastAttempt.current.id
        : crypto.randomUUID();
      lastAttempt.current = { payload, id: submissionId };

      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, form, submissionId }),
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
      lastAttempt.current = null;
      reset();
      setState('success');
    } catch {
      setErrorMessage('Não foi possível confirmar o envio. Confira sua conexão e tente novamente.');
      setState('error');
    } finally {
      inFlight.current = false;
    }
  }
  return { state, errorMessage, submit, startAgain: () => setState('idle') };
}
