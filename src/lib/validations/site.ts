// Site Validation Schemas
import { z } from 'zod';

export const siteSchema = z.object({
  name: z.string().min(2, 'Site adı en az 2 karakter olmalı'),
  address: z.string().optional(),
});

export type SiteInput = z.infer<typeof siteSchema>;
