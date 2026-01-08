// Portal Layout (KDK & Owner)
'use client';

import { useState } from 'react';
import { useSession } from 'next-auth/react';
import { Sidebar, SidebarItem } from '@/components/layouts/Sidebar';
import { Header } from '@/components/layouts/Header';
import {
  LayoutDashboard,
  DollarSign,
  MessageSquare,
  Gauge,
  Bell,
} from 'lucide-react';

const portalNavItems: SidebarItem[] = [
  { label: 'Dashboard', href: '/portal/dashboard', icon: LayoutDashboard },
  { label: 'Aidatlarım', href: '/portal/dues', icon: DollarSign },
  { label: 'Taleplerim', href: '/portal/requests', icon: MessageSquare },
  { label: 'Sayaçlarım', href: '/portal/meters', icon: Gauge },
  { label: 'Duyurular', href: '/portal/announcements', icon: Bell },
];

export default function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { data: session } = useSession();

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      <Sidebar
        items={portalNavItems}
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
