// Portal Dues Page
import { requireAuth } from '@/lib/auth-helpers';
import { duesService } from '@/services/dues.service';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/Table';
import { EmptyState } from '@/components/ui/EmptyState';
import { DollarSign } from 'lucide-react';
import { formatDate, formatCurrency } from '@/lib/utils';

export default async function PortalDuesPage() {
  const session = await requireAuth();
  const dues = await duesService.getUserDues(session.user.id);

  const statusVariants: Record<string, 'success' | 'warning' | 'danger'> = {
    PAID: 'success',
    PENDING: 'warning',
    OVERDUE: 'danger',
  };

  const statusLabels: Record<string, string> = {
    PAID: 'Ödendi',
    PENDING: 'Bekliyor',
    OVERDUE: 'Gecikmiş',
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Aidatlarım</h1>

      <Card>
        {dues.length === 0 ? (
          <EmptyState
            icon={<DollarSign className="w-12 h-12" />}
            title="Henüz aidat kaydı yok"
            description="Aidat bilgileriniz burada görünecektir"
          />
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Site</TableHead>
                <TableHead>Konut</TableHead>
                <TableHead>Dönem</TableHead>
                <TableHead>Tutar</TableHead>
                <TableHead>Son Ödeme</TableHead>
                <TableHead>Durum</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {dues.map((due: any) => (
                <TableRow key={due.id}>
                  <TableCell className="font-medium">{due.site.name}</TableCell>
                  <TableCell>
                    {due.unit ? `${due.unit.block || ''} ${due.unit.doorNo}`.trim() : '-'}
                  </TableCell>
                  <TableCell>
                    {due.month ? `${due.month}/${due.year}` : due.year}
                  </TableCell>
                  <TableCell className="font-semibold">
                    {formatCurrency(due.amount)}
                  </TableCell>
                  <TableCell>{formatDate(due.dueDate)}</TableCell>
                  <TableCell>
                    <Badge variant={statusVariants[due.status]}>
                      {statusLabels[due.status]}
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
