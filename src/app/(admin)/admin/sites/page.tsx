// Admin Sites List Page
import { requireAdmin } from '@/lib/auth-helpers';
import { siteService } from '@/services/site.service';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/Table';
import { EmptyState } from '@/components/ui/EmptyState';
import { Plus, Building2, Pencil, Trash2 } from 'lucide-react';
import { formatDate } from '@/lib/utils';

export default async function SitesPage() {
  await requireAdmin();

  const sites = await siteService.getAllSites();

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Siteler</h1>
        <Link href="/admin/sites/new">
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Yeni Site
          </Button>
        </Link>
      </div>

      <Card>
        {sites.length === 0 ? (
          <EmptyState
            icon={<Building2 className="w-12 h-12" />}
            title="Henüz site eklenmemiş"
            description="Yeni site eklemek için yukarıdaki butonu kullanın"
            action={
              <Link href="/admin/sites/new">
                <Button>Yeni Site Ekle</Button>
              </Link>
            }
          />
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Site Adı</TableHead>
                <TableHead>Adres</TableHead>
                <TableHead>Konut Sayısı</TableHead>
                <TableHead>Oluşturulma</TableHead>
                <TableHead className="text-right">İşlemler</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sites.map((site: any) => (
                <TableRow key={site.id}>
                  <TableCell className="font-medium">{site.name}</TableCell>
                  <TableCell>{site.address || '-'}</TableCell>
                  <TableCell>{site._count?.units || 0}</TableCell>
                  <TableCell>{formatDate(site.createdAt)}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link href={`/admin/sites/${site.id}`}>
                        <Button variant="ghost" size="sm">
                          <Pencil className="w-4 h-4" />
                        </Button>
                      </Link>
                      <Button variant="ghost" size="sm">
                        <Trash2 className="w-4 h-4 text-danger" />
                      </Button>
                    </div>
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
