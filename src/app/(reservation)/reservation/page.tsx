// Reservation Page
import { requireAuth } from '@/lib/auth-helpers';
import { Card, CardHeader, CardTitle } from '@/components/ui/Card';
import { ReservationForm } from '@/components/features/reservations/ReservationForm';
import { prisma } from '@/lib/db';

export default async function ReservationPage() {
  const session = await requireAuth();

  // Get all sites and units for reservation
  const sites = await prisma.site.findMany({
    include: {
      units: {
        orderBy: [
          { block: 'asc' },
          { doorNo: 'asc' },
        ],
      },
    },
  });

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Yeni Rezervasyon</h1>

      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Rezervasyon Bilgileri</CardTitle>
          <p className="text-sm text-gray-500 mt-2">
            Konut ve tarih seçimi yaparak rezervasyon oluşturabilirsiniz.
            Çakışan rezervasyonlar sistem tarafından engellenecektir.
          </p>
        </CardHeader>
        <ReservationForm sites={sites} userId={session.user.id} />
      </Card>
    </div>
  );
}
