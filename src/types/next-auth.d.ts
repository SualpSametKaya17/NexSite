// NextAuth Type Extensions
import { Role } from '@prisma/client';
import 'next-auth';
import 'next-auth/jwt';

declare module 'next-auth' {
  interface User {
    id: string;
    email: string;
    name: string;
    role: Role;
    siteIds?: string[];
    unitIds?: string[];
  }

  interface Session {
    user: {
      id: string;
      email: string;
      name: string;
      role: Role;
      siteIds: string[];
      unitIds: string[];
    };
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    id: string;
    role: Role;
    siteIds: string[];
    unitIds: string[];
  }
}
