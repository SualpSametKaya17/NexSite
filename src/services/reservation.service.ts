// Reservation Service
import { reservationRepository } from '@/repositories/reservation.repository';
import { ReservationInput } from '@/lib/validations/reservation';

export const reservationService = {
  async getAllReservations() {
    return reservationRepository.findAll();
  },

  async getUserReservations(userId: string) {
    return reservationRepository.findByUserId(userId);
  },

  async getReservationById(id: string) {
    return reservationRepository.findById(id);
  },

  async createReservation(data: ReservationInput, userId: string) {
    // Check for conflicts
    const hasConflict = await reservationRepository.checkConflict(
      data.unitId,
      data.startDate,
      data.endDate
    );

    if (hasConflict) {
      throw new Error('Seçtiğiniz tarihler için bu konut zaten rezerve edilmiş');
    }

    return reservationRepository.create({
      siteId: data.siteId,
      unitId: data.unitId,
      createdByUserId: userId,
      startDate: data.startDate,
      endDate: data.endDate,
    });
  },

  async cancelReservation(id: string) {
    return reservationRepository.cancel(id);
  },
};
