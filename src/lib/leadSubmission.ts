import { z } from 'zod';

const fullName = z.string().trim().min(3, 'Informe seu nome completo').max(160, 'Use até 160 caracteres');
const email = z.string().trim().toLowerCase().max(254, 'Use até 254 caracteres').email('E-mail inválido');
const phone = z.string().trim().regex(/^[+0-9().\s-]{10,32}$/, 'Telefone ou WhatsApp inválido')
  .transform(value => value.replace(/\D/g, ''))
  .pipe(z.string().min(10, 'Informe de 10 a 15 dígitos').max(15, 'Informe de 10 a 15 dígitos'));

export const diagnosisSchema = z.object({
  full_name: fullName,
  email,
  phone,
  message: z.string().trim().max(4000, 'Use até 4.000 caracteres').optional(),
});

export const budgetSchema = diagnosisSchema.extend({
  company: z.string().trim().min(2, 'Informe o nome da empresa').max(180, 'Use até 180 caracteres'),
  project_type: z.string().refine(value => [
    'site-institucional', 'landing-page', 'ecommerce', 'sistema-web', 'automacao-ia', 'outros',
  ].includes(value), 'Selecione o tipo de projeto'),
  budget_range: z.string().refine(value => [
    '1.5-5k', '5-15k', '15-50k', '50k+',
  ].includes(value), 'Selecione uma faixa de investimento'),
  message: z.string().trim().min(10, 'Conte-nos um pouco mais sobre o projeto')
    .max(3900, 'Use até 3.900 caracteres'),
});

const submissionId = z.uuidv4();
export const leadRequestSchema = z.discriminatedUnion('form', [
  diagnosisSchema.extend({ form: z.literal('diagnostico'), submissionId }),
  budgetSchema.extend({ form: z.literal('orcamento'), submissionId }),
  diagnosisSchema.extend({
    form: z.literal('contato'),
    submissionId,
    company: z.string().trim().max(180).optional(),
    service_interest: z.string().trim().max(180).optional(),
  }),
]);
