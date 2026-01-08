// Site Repository - Data Access Layer
import { prisma } from '@/lib/db';
import { Site } from '@prisma/client';

export const siteRepository = {
  async findAll(): Promise<Site[]> {
    return prisma.site.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        _count: {
          select: { units: true },
        },
      },
    });
  },

  async findById(id: string): Promise<Site | null> {
    return prisma.site.findUnique({
      where: { id },
      include: {
        units: true,
      },
    });
  },

  async create(data: { name: string; address?: string }): Promise<Site> {
    return prisma.site.create({
      data,
    });
  },

  async update(id: string, data: { name?: string; address?: string }): Promise<Site> {
    return prisma.site.update({
      where: { id },
      data,
    });
  },

  async delete(id: string): Promise<Site> {
    return prisma.site.delete({
      where: { id },
    });
  },
};
