// Root Page - Redirect to appropriate portal
import { redirect } from 'next/navigation';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

export default async function HomePage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect('/login');
  }

  // Redirect based on role
  switch (session.user.role) {
    case 'ADMIN':
      redirect('/admin/dashboard');
    case 'KDK':
    case 'OWNER':
      redirect('/portal/dashboard');
    default:
      redirect('/login');
  }
}
