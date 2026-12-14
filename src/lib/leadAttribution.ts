import { z } from 'zod';

export const campaignFields = [
  'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content',
  'gclid', 'gbraid', 'wbraid',
] as const;

export const attributionPath = z.string().max(240)
  .regex(/^\/(?:[a-z0-9_-]+\/)*[a-z0-9_-]*$/i);

const campaignLabel = z.string().trim().min(1).max(100)
  .regex(/^[\p{L}\p{N} ._~()-]+$/u)
  .refine(value => !/\d{8,}/.test(value));
const clickId = z.string().min(1).max(200).regex(/^[A-Za-z0-9_-]+$/);

export const campaignSchema = z.object({
  utm_source: campaignLabel.optional(),
  utm_medium: campaignLabel.optional(),
  utm_campaign: campaignLabel.optional(),
  utm_term: campaignLabel.optional(),
  utm_content: campaignLabel.optional(),
  gclid: clickId.optional(),
  gbraid: clickId.optional(),
  wbraid: clickId.optional(),
});

export const attributionTouchSchema = z.object({
  campaign: campaignSchema,
  page: attributionPath,
  at: z.iso.datetime(),
});

export const visitorAttributionSchema = z.object({
  first_page: attributionPath,
  first_touch: attributionTouchSchema,
  last_touch: attributionTouchSchema.nullable(),
});

export const leadAttributionSchema = visitorAttributionSchema.extend({
  conversion_page: attributionPath,
  session_id: z.uuidv4().optional(),
});

export type Campaign = z.infer<typeof campaignSchema>;
export type AttributionTouch = z.infer<typeof attributionTouchSchema>;
export type VisitorAttribution = z.infer<typeof visitorAttributionSchema>;
export type LeadAttribution = z.infer<typeof leadAttributionSchema>;
