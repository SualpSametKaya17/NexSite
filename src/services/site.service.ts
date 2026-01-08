// Site Service - Business Logic Layer
import { siteRepository } from '@/repositories/site.repository';
import { SiteInput } from '@/lib/validations/site';
import { prisma } from '@/lib/db';

export const siteService = {
  async getAllSites() {
    return siteRepository.findAll();
  },

  async getSiteById(id: string) {
    const site = await siteRepository.findById(id);
    if (!site) {
      throw new Error('Site bulunamadı');
    }
    return site;
  },

  async createSite(data: SiteInput, userId: string) {
    const site = await siteRepository.create(data);

    // Audit log
    await prisma.auditLog.create({
      data: {
        userId,
        action: 'CREATE',
        entity: 'Site',
        entityId: site.id,
        metadata: JSON.stringify(data),
      },
    });

    return site;
  },

  async updateSite(id: string, data: SiteInput, userId: string) {
    const site = await siteRepository.update(id, data);

    // Audit log
    await prisma.auditLog.create({
      data: {
        userId,
        action: 'UPDATE',
        entity: 'Site',
        entityId: site.id,
        metadata: JSON.stringify(data),
      },
    });

    return site;
  },

  async deleteSite(id: string, userId: string) {
    const site = await siteRepository.delete(id);

    // Audit log
    await prisma.auditLog.create({
      data: {
        userId,
        action: 'DELETE',
        entity: 'Site',
        entityId: site.id,
      },
    });

    return site;
  },
};
