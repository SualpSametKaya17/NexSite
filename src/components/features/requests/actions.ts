// Request Server Actions
'use server';

import { revalidatePath } from 'next/cache';
import { requestService } from '@/services/request.service';
import { requestSchema, RequestInput } from '@/lib/validations/request';
import { requireAuth } from '@/lib/auth-helpers';

export async function createRequest(data: RequestInput, userId: string) {
  await requireAuth();
  const validated = requestSchema.parse(data);

  const request = await requestService.createRequest(validated, userId);

  revalidatePath('/portal/requests');
  return request;
}
