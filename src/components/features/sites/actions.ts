// Site Server Actions
'use server';

import { revalidatePath } from 'next/cache';
import { siteService } from '@/services/site.service';
import { siteSchema, SiteInput } from '@/lib/validations/site';
import { requireAdmin } from '@/lib/auth-helpers';

export async function createSite(data: SiteInput) {
  const session = await requireAdmin();
  const validated = siteSchema.parse(data);

  const site = await siteService.createSite(validated, session.user.id);

  revalidatePath('/admin/sites');
  return site;
}

export async function updateSite(id: string, data: SiteInput) {
  const session = await requireAdmin();
  const validated = siteSchema.parse(data);

  const site = await siteService.updateSite(id, validated, session.user.id);

  revalidatePath('/admin/sites');
  revalidatePath(`/admin/sites/${id}`);
  return site;
}

export async function deleteSite(id: string) {
  const session = await requireAdmin();

  await siteService.deleteSite(id, session.user.id);

  revalidatePath('/admin/sites');
}
