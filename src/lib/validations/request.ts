// Request Validation Schemas
import { z } from 'zod';
import { REQUEST_CATEGORIES } from '@/lib/constants';

export const requestSchema = z.object({
  siteId: z.string().min(1, 'Site seçimi zorunlu'),
  unitId: z.string().optional(),
  category: z.enum(REQUEST_CATEGORIES as unknown as [string, ...string[]]),
  preferredDate: z.coerce.date().optional(),
  note: z.string().max(1000, 'Not en fazla 1000 karakter olabilir').optional(),
});

export type RequestInput = z.infer<typeof requestSchema>;
