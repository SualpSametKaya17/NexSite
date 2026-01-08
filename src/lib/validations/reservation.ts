// Reservation Validation Schemas
import { z } from 'zod';

export const reservationSchema = z.object({
  siteId: z.string().min(1, 'Site seçimi zorunlu'),
  unitId: z.string().min(1, 'Konut seçimi zorunlu'),
  startDate: z.coerce.date(),
  endDate: z.coerce.date(),
}).refine((data) => data.endDate > data.startDate, {
  message: 'Bitiş tarihi başlangıç tarihinden sonra olmalı',
  path: ['endDate'],
});

export type ReservationInput = z.infer<typeof reservationSchema>;
