// New Request Page
import { requireAuth } from '@/lib/auth-helpers';
import { Card, CardHeader, CardTitle } from '@/components/ui/Card';
import { RequestForm } from '@/components/features/requests/RequestForm';
import { prisma } from '@/lib/db';

export default async function NewRequestPage() {
  const session = await requireAuth();

  // Get user's sites and units
  const ownerships = await prisma.ownership.findMany({
    where: { userId: session.user.id },
    include: {
      site: true,
      unit: true,
    },
  });

  const sites = [...new Map(ownerships.map((o) => [o.site.id, o.site])).values()];

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Yeni Talep Oluştur</h1>

      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Talep Bilgileri</CardTitle>
        </CardHeader>
        <RequestForm sites={sites} userId={session.user.id} />
      </Card>
    </div>
  );
}
