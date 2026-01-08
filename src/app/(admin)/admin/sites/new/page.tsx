// New Site Page
import { requireAdmin } from '@/lib/auth-helpers';
import { Card, CardHeader, CardTitle } from '@/components/ui/Card';
import { SiteForm } from '@/components/features/sites/SiteForm';

export default async function NewSitePage() {
  await requireAdmin();

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Yeni Site Ekle</h1>

      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Site Bilgileri</CardTitle>
        </CardHeader>
        <SiteForm />
      </Card>
    </div>
  );
}
