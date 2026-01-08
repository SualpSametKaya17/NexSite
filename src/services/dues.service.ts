// Dues Service
import { duesRepository } from '@/repositories/dues.repository';
import { DuesInput } from '@/lib/validations/dues';
import { DuesStatus } from '@prisma/client';

export const duesService = {
  async getUserDues(userId: string) {
    return duesRepository.findByUserId(userId);
  },

  async getAllDues() {
    return duesRepository.findAll();
  },

  async createDues(data: DuesInput) {
    return duesRepository.create({
      siteId: data.siteId,
      unitId: data.unitId,
      year: data.year,
      month: data.month,
      amount: data.amount,
      dueDate: data.dueDate,
    });
  },

  async markAsPaid(id: string) {
    return duesRepository.updateStatus(id, DuesStatus.PAID);
  },
};
