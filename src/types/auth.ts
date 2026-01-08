// Auth Types
import { Role } from '@prisma/client';

export interface SessionUser {
  id: string;
  email: string;
  name: string;
  role: Role;
  siteIds?: string[]; // For KDK - sites they manage
  unitIds?: string[]; // For OWNER - units they own
}

export interface AuthSession {
  user: SessionUser;
  expires: string;
}
