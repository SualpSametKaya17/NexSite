// Dues Validation Schemas
import { z } from 'zod';

export const duesSchema = z.object({
  siteId: z.string().min(1, 'Site seçimi zorunlu'),
  unitId: z.string().optional(),
  year: z.coerce.number().int().min(2020).max(2100),
  month: z.coerce.number().int().min(1).max(12).optional(),
  amount: z.coerce.number().positive('Tutar sıfırdan büyük olmalı'),
  dueDate: z.coerce.date(),
});

export type DuesInput = z.infer<typeof duesSchema>;
