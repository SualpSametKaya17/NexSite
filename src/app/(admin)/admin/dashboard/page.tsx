// Admin Dashboard
import { requireAdmin } from '@/lib/auth-helpers';
import { Card, CardHeader, CardTitle } from '@/components/ui/Card';
import { prisma } from '@/lib/db';
import { Building2, Home, DollarSign, MessageSquare } from 'lucide-react';

export default async function AdminDashboard() {
  await requireAdmin();

  // Fetch summary data
  const [sitesCount, unitsCount, pendingDues, pendingRequests] = await Promise.all([
    prisma.site.count(),
    prisma.unit.count(),
    prisma.dues.count({ where: { status: 'PENDING' } }),
    prisma.request.count({ where: { status: 'PENDING' } }),
  ]);

  const stats = [
    {
      title: 'Toplam Site',
      value: sitesCount,
      icon: Building2,
      color: 'text-primary',
      bgColor: 'bg-primary-50',
    },
    {
      title: 'Toplam Konut',
      value: unitsCount,
      icon: Home,
      color: 'text-success',
      bgColor: 'bg-success-50',
    },
    {
      title: 'Bekleyen Aidat',
      value: pendingDues,
      icon: DollarSign,
      color: 'text-warning',
      bgColor: 'bg-warning-50',
    },
    {
      title: 'Bekleyen Talep',
      value: pendingRequests,
      icon: MessageSquare,
      color: 'text-danger',
      bgColor: 'bg-danger-50',
    },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500 mb-1">{stat.title}</p>
                  <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-xl ${stat.bgColor}`}>
                  <Icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Son Talepler</CardTitle>
          </CardHeader>
          <p className="text-sm text-gray-500">Yakında eklenecek...</p>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Yaklaşan Rezervasyonlar</CardTitle>
          </CardHeader>
          <p className="text-sm text-gray-500">Yakında eklenecek...</p>
        </Card>
      </div>
    </div>
  );
}
