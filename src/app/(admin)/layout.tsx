// Admin Layout
'use client';

import { useState } from 'react';
import { useSession } from 'next-auth/react';
import { Sidebar, SidebarItem } from '@/components/layouts/Sidebar';
import { Header } from '@/components/layouts/Header';
import {
  LayoutDashboard,
  Building2,
  Home,
  Users,
  Gauge,
  DollarSign,
  MessageSquare,
  Wrench,
  Bell,
  Calendar,
  FileText,
} from 'lucide-react';

const adminNavItems: SidebarItem[] = [
  { label: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
  { label: 'Siteler', href: '/admin/sites', icon: Building2 },
  { label: 'Konutlar', href: '/admin/units', icon: Home },
  { label: 'Mülk Sahipleri', href: '/admin/owners', icon: Users },
  { label: 'Sayaçlar', href: '/admin/meters', icon: Gauge },
  { label: 'Aidatlar', href: '/admin/dues', icon: DollarSign },
  { label: 'Talepler', href: '/admin/requests', icon: MessageSquare },
  { label: 'Hizmetler', href: '/admin/services', icon: Wrench },
  { label: 'Duyurular', href: '/admin/announcements', icon: Bell },
  { label: 'Rezervasyonlar', href: '/admin/reservations', icon: Calendar },
  { label: 'Raporlar', href: '/admin/reports', icon: FileText },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { data: session } = useSession();

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      <Sidebar
        items={adminNavItems}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header
          userName={session?.user?.name}
          onMenuClick={() => setSidebarOpen(true)}
        />

        <main className="flex-1 overflow-y-auto">
          <div className="max-w-7xl mx-auto p-4 lg:p-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
