// Edit Site Page
import { requireAdmin } from '@/lib/auth-helpers';
import { siteService } from '@/services/site.service';
import { Card, CardHeader, CardTitle } from '@/components/ui/Card';
import { SiteForm } from '@/components/features/sites/SiteForm';
import { notFound } from 'next/navigation';

export default async function EditSitePage({
  params,
}: {
  params: { id: string };
}) {
  await requireAdmin();

  let site;
  try {
    site = await siteService.getSiteById(params.id);
  } catch {
    notFound();
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Site Düzenle</h1>

      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Site Bilgileri</CardTitle>
        </CardHeader>
        <SiteForm site={site} />
      </Card>
    </div>
  );
}
