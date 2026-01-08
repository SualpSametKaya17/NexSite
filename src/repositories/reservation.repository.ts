// Reservation Repository
import { prisma } from '@/lib/db';
import { Reservation, ReservationStatus } from '@prisma/client';

export const reservationRepository = {
  async findAll() {
    return prisma.reservation.findMany({
      include: {
        site: true,
        unit: true,
        createdBy: true,
      },
      orderBy: { startDate: 'desc' },
    });
  },

  async findByUserId(userId: string) {
    return prisma.reservation.findMany({
      where: { createdByUserId: userId },
      include: {
        site: true,
        unit: true,
      },
      orderBy: { startDate: 'desc' },
    });
  },

  async findById(id: string) {
    return prisma.reservation.findUnique({
      where: { id },
      include: {
        site: true,
        unit: true,
        createdBy: true,
      },
    });
  },

  async checkConflict(
    unitId: string,
    startDate: Date,
    endDate: Date,
    excludeId?: string
  ): Promise<boolean> {
    const conflicts = await prisma.reservation.count({
      where: {
        unitId,
        status: ReservationStatus.CONFIRMED,
        id: excludeId ? { not: excludeId } : undefined,
        OR: [
          {
            // New reservation starts during existing reservation
            AND: [
              { startDate: { lte: startDate } },
              { endDate: { gte: startDate } },
            ],
          },
          {
            // New reservation ends during existing reservation
            AND: [
              { startDate: { lte: endDate } },
              { endDate: { gte: endDate } },
            ],
          },
          {
            // New reservation completely covers existing reservation
            AND: [
              { startDate: { gte: startDate } },
              { endDate: { lte: endDate } },
            ],
          },
        ],
      },
    });

    return conflicts > 0;
  },

  async create(data: {
    siteId: string;
    unitId: string;
    createdByUserId: string;
    startDate: Date;
    endDate: Date;
  }): Promise<Reservation> {
    return prisma.reservation.create({
      data,
    });
  },

  async cancel(id: string): Promise<Reservation> {
    return prisma.reservation.update({
      where: { id },
      data: { status: ReservationStatus.CANCELLED },
    });
  },
};
