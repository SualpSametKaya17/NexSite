// Request Service
import { requestRepository } from '@/repositories/request.repository';
import { RequestInput } from '@/lib/validations/request';
import { RequestStatus } from '@prisma/client';

export const requestService = {
  async getUserRequests(userId: string) {
    return requestRepository.findByUserId(userId);
  },

  async getAllRequests() {
    return requestRepository.findAll();
  },

  async getRequestById(id: string) {
    return requestRepository.findById(id);
  },

  async createRequest(data: RequestInput, userId: string) {
    return requestRepository.create({
      siteId: data.siteId,
      unitId: data.unitId,
      createdByUserId: userId,
      category: data.category,
      preferredDate: data.preferredDate,
      note: data.note,
    });
  },

  async updateRequestStatus(id: string, status: RequestStatus, price?: number) {
    return requestRepository.updateStatus(id, status, price);
  },
};
