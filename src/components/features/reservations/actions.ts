// Reservation Server Actions
'use server';

import { revalidatePath } from 'next/cache';
import { reservationService } from '@/services/reservation.service';
import { reservationSchema, ReservationInput } from '@/lib/validations/reservation';
import { requireAuth } from '@/lib/auth-helpers';

export async function createReservation(data: ReservationInput, userId: string) {
  await requireAuth();
  const validated = reservationSchema.parse(data);

  const reservation = await reservationService.createReservation(validated, userId);

  revalidatePath('/reservation/my-reservations');
  revalidatePath('/admin/reservations');
  return reservation;
}

export async function cancelReservation(id: string) {
  await requireAuth();

  await reservationService.cancelReservation(id);

  revalidatePath('/reservation/my-reservations');
  revalidatePath('/admin/reservations');
}
