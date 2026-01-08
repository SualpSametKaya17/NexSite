// Application Constants
export const ROLES = {
  ADMIN: 'ADMIN',
  KDK: 'KDK',
  OWNER: 'OWNER',
} as const;

export const DUES_STATUS = {
  PENDING: 'PENDING',
  PAID: 'PAID',
  OVERDUE: 'OVERDUE',
} as const;

export const REQUEST_STATUS = {
  PENDING: 'PENDING',
  APPROVED: 'APPROVED',
  COMPLETED: 'COMPLETED',
  REJECTED: 'REJECTED',
} as const;

export const RESERVATION_STATUS = {
  CONFIRMED: 'CONFIRMED',
  CANCELLED: 'CANCELLED',
} as const;

export const REQUEST_CATEGORIES = [
  'Bakım ve Onarım',
  'Temizlik',
  'Güvenlik',
  'Ortak Alan Kullanımı',
  'Diğer',
] as const;
