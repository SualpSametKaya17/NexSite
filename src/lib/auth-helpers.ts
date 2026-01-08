// Auth Helper Functions
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { Role } from '@prisma/client';

export async function requireAuth() {
  const session = await getServerSession(authOptions);
  if (!session) {
    redirect('/login');
  }
  return session;
}

export async function requireRole(allowedRoles: Role[]) {
  const session = await requireAuth();
  if (!allowedRoles.includes(session.user.role)) {
    redirect('/login');
  }
  return session;
}

export async function requireAdmin() {
  return requireRole(['ADMIN']);
}

export async function getCurrentUser() {
  const session = await getServerSession(authOptions);
  return session?.user || null;
}

// Check if user has access to a site
export function hasSiteAccess(userRole: Role, userSiteIds: string[], siteId: string): boolean {
  if (userRole === 'ADMIN') return true;
  return userSiteIds.includes(siteId);
}

// Check if user has access to a unit
export function hasUnitAccess(userRole: Role, userUnitIds: string[], unitId: string): boolean {
  if (userRole === 'ADMIN') return true;
  return userUnitIds.includes(unitId);
}
