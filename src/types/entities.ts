// Entity Types (extending Prisma types)
import type {
  Site,
  Unit,
  User,
  Ownership,
  Dues,
  Request,
  Announcement,
  Reservation,
} from '@prisma/client';

// Extended types with relations
export type SiteWithUnits = Site & {
  units: Unit[];
};

export type UnitWithRelations = Unit & {
  site: Site;
  ownerships: (Ownership & { user: User })[];
  meters?: {
    waterSubNo?: string | null;
    electricSubNo?: string | null;
    internetSubNo?: string | null;
  } | null;
};

export type RequestWithRelations = Request & {
  site: Site;
  unit?: Unit | null;
  createdBy: User;
};

export type ReservationWithRelations = Reservation & {
  site: Site;
  unit: Unit;
  createdBy: User;
};
