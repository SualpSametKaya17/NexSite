// Portal Dashboard
import { requireAuth } from '@/lib/auth-helpers';
import { Card, CardHeader, CardTitle } from '@/components/ui/Card';
import { duesService } from '@/services/dues.service';
import { requestService } from '@/services/request.service';
import { DollarSign, MessageSquare, CheckCircle, Clock } from 'lucide-react';

export default async function PortalDashboard() {
  const session = await requireAuth();
  const userId = session.user.id;

  const [dues, requests] = await Promise.all([
    duesService.getUserDues(userId),
    requestService.getUserRequests(userId),
  ]);

  const pendingDues = dues.filter((d) => d.status === 'PENDING').length;
  const paidDues = dues.filter((d) => d.status === 'PAID').length;
  const pendingRequests = requests.filter((r) => r.status === 'PENDING').length;
  const completedRequests = requests.filter((r) => r.status === 'COMPLETED').length;

  const stats = [
    {
      title: 'Bekleyen Aidat',
      value: pendingDues,
      icon: DollarSign,
      color: 'text-warning',
      bgColor: 'bg-warning-50',
    },
    {
      title: 'Ödenen Aidat',
      value: paidDues,
      icon: CheckCircle,
      color: 'text-success',
      bgColor: 'bg-success-50',
    },
    {
      title: 'Bekleyen Talep',
      value: pendingRequests,
      icon: Clock,
      color: 'text-primary',
      bgColor: 'bg-primary-50',
    },
    {
      title: 'Tamamlanan Talep',
      value: completedRequests,
      icon: MessageSquare,
      color: 'text-success',
      bgColor: 'bg-success-50',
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

      <div className="mt-8">
        <Card>
          <CardHeader>
            <CardTitle>Hoş Geldiniz!</CardTitle>
          </CardHeader>
          <p className="text-sm text-gray-600">
            Aidatlarınızı ve taleplerinizi sol menüden takip edebilirsiniz.
          </p>
        </Card>
      </div>
    </div>
  );
}
