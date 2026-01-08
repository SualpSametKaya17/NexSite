// Reservation Layout
'use client';

import { useState } from 'react';
import { useSession } from 'next-auth/react';
import { Sidebar, SidebarItem } from '@/components/layouts/Sidebar';
import { Header } from '@/components/layouts/Header';
import {
  Calendar,
  List,
} from 'lucide-react';

const reservationNavItems: SidebarItem[] = [
  { label: 'Yeni Rezervasyon', href: '/reservation', icon: Calendar },
  { label: 'Rezervasyonlarım', href: '/reservation/my-reservations', icon: List },
];

export default function ReservationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { data: session } = useSession();

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      <Sidebar
        items={reservationNavItems}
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
