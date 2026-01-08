// Portal Requests Page
import { requireAuth } from '@/lib/auth-helpers';
import { requestService } from '@/services/request.service';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/Table';
import { EmptyState } from '@/components/ui/EmptyState';
import { Plus, MessageSquare } from 'lucide-react';
import { formatDateTime } from '@/lib/utils';

export default async function PortalRequestsPage() {
  const session = await requireAuth();
  const requests = await requestService.getUserRequests(session.user.id);

  const statusVariants: Record<string, 'default' | 'success' | 'warning' | 'danger'> = {
    PENDING: 'warning',
    APPROVED: 'default',
    COMPLETED: 'success',
    REJECTED: 'danger',
  };

  const statusLabels: Record<string, string> = {
    PENDING: 'Bekliyor',
    APPROVED: 'Onaylandı',
    COMPLETED: 'Tamamlandı',
    REJECTED: 'Reddedildi',
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Taleplerim</h1>
        <Link href="/portal/requests/new">
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Yeni Talep
          </Button>
        </Link>
      </div>

      <Card>
        {requests.length === 0 ? (
          <EmptyState
            icon={<MessageSquare className="w-12 h-12" />}
            title="Henüz talep oluşturmadınız"
            description="Yeni talep oluşturmak için yukarıdaki butonu kullanın"
            action={
              <Link href="/portal/requests/new">
                <Button>Yeni Talep Oluştur</Button>
              </Link>
            }
          />
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Site</TableHead>
                <TableHead>Kategori</TableHead>
                <TableHead>Tarih</TableHead>
                <TableHead>Durum</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {requests.map((request: any) => (
                <TableRow key={request.id}>
                  <TableCell className="font-medium">{request.site.name}</TableCell>
                  <TableCell>{request.category}</TableCell>
                  <TableCell>{formatDateTime(request.createdAt)}</TableCell>
                  <TableCell>
                    <Badge variant={statusVariants[request.status]}>
                      {statusLabels[request.status]}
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
