// Unit Validation Schemas
import { z } from 'zod';

export const unitSchema = z.object({
  siteId: z.string().min(1, 'Site seçimi zorunlu'),
  block: z.string().optional(),
  floor: z.coerce.number().int().optional(),
  doorNo: z.string().min(1, 'Kapı numarası zorunlu'),
  rooms: z.coerce.number().int().min(1).optional(),
  area: z.coerce.number().positive().optional(),
});

export type UnitInput = z.infer<typeof unitSchema>;
