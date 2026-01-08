// Dues Repository
import { prisma } from '@/lib/db';
import { Dues, DuesStatus } from '@prisma/client';

export const duesRepository = {
  async findByUserId(userId: string) {
    const ownerships = await prisma.ownership.findMany({
      where: { userId },
      select: { unitId: true },
    });

    const unitIds = ownerships.map((o) => o.unitId);

    return prisma.dues.findMany({
      where: {
        unitId: { in: unitIds },
      },
      include: {
        site: true,
        unit: true,
      },
      orderBy: [
        { year: 'desc' },
        { month: 'desc' },
      ],
    });
  },

  async findAll() {
    return prisma.dues.findMany({
      include: {
        site: true,
        unit: true,
      },
      orderBy: [
        { year: 'desc' },
        { month: 'desc' },
      ],
    });
  },

  async create(data: {
    siteId: string;
    unitId?: string;
    year: number;
    month?: number;
    amount: number;
    dueDate: Date;
  }): Promise<Dues> {
    return prisma.dues.create({
      data,
    });
  },

  async updateStatus(id: string, status: DuesStatus): Promise<Dues> {
    return prisma.dues.update({
      where: { id },
      data: {
        status,
        paidAt: status === 'PAID' ? new Date() : null,
      },
    });
  },
};
