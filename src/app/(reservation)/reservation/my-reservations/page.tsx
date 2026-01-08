// My Reservations Page
import { requireAuth } from '@/lib/auth-helpers';
import { reservationService } from '@/services/reservation.service';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/Table';
import { EmptyState } from '@/components/ui/EmptyState';
import { Calendar } from 'lucide-react';
import { formatDate } from '@/lib/utils';

export default async function MyReservationsPage() {
  const session = await requireAuth();
  const reservations = await reservationService.getUserReservations(session.user.id);

  const statusVariants: Record<string, 'success' | 'danger'> = {
    CONFIRMED: 'success',
    CANCELLED: 'danger',
  };

  const statusLabels: Record<string, string> = {
    CONFIRMED: 'Onaylandı',
    CANCELLED: 'İptal Edildi',
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Rezervasyonlarım</h1>

      <Card>
        {reservations.length === 0 ? (
          <EmptyState
            icon={<Calendar className="w-12 h-12" />}
            title="Henüz rezervasyonunuz yok"
            description="Yeni rezervasyon oluşturmak için sol menüyü kullanın"
          />
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Site</TableHead>
                <TableHead>Konut</TableHead>
                <TableHead>Başlangıç</TableHead>
                <TableHead>Bitiş</TableHead>
                <TableHead>Durum</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {reservations.map((reservation: any) => (
                <TableRow key={reservation.id}>
                  <TableCell className="font-medium">{reservation.site.name}</TableCell>
                  <TableCell>
                    {`${reservation.unit.block || ''} ${reservation.unit.doorNo}`.trim()}
                  </TableCell>
                  <TableCell>{formatDate(reservation.startDate)}</TableCell>
                  <TableCell>{formatDate(reservation.endDate)}</TableCell>
                  <TableCell>
                    <Badge variant={statusVariants[reservation.status]}>
                      {statusLabels[reservation.status]}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </Card>
    </div>
  );
}
