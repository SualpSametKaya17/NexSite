// Request Repository
import { prisma } from '@/lib/db';
import { Request, RequestStatus } from '@prisma/client';

export const requestRepository = {
  async findByUserId(userId: string) {
    return prisma.request.findMany({
      where: { createdByUserId: userId },
      include: {
        site: true,
        unit: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  },

  async findAll() {
    return prisma.request.findMany({
      include: {
        site: true,
        unit: true,
        createdBy: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  },

  async findById(id: string) {
    return prisma.request.findUnique({
      where: { id },
      include: {
        site: true,
        unit: true,
        createdBy: true,
      },
    });
  },

  async create(data: {
    siteId: string;
    unitId?: string;
    createdByUserId: string;
    category: string;
    preferredDate?: Date;
    note?: string;
  }): Promise<Request> {
    return prisma.request.create({
      data,
    });
  },

  async updateStatus(id: string, status: RequestStatus, price?: number): Promise<Request> {
    return prisma.request.update({
      where: { id },
      data: { status, price },
    });
  },
};
