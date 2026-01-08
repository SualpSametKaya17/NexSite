# NexSite - Multi-Tenant Portal Mimarisi

## 🎯 Proje Genel Bakış
3 portal, 4 site (multi-tenant), rol bazlı yetkilendirme ile modern site yönetim sistemi.

## 📊 Sayfa Haritası

### 1. AUTH (Ortak)
```
/login                    → Tüm roller için ortak giriş
/logout                   → Çıkış endpoint
```

### 2. ADMIN PORTALI
```
/admin
├── /dashboard            → Genel metrikler (aidat, talep, rezervasyon özeti)
├── /sites                → Site/Bina Listesi
│   ├── /new              → Yeni Site Ekle
│   └── /[id]             → Site Düzenle
├── /units                → Konut/Mülk Yönetimi
│   ├── /new              → Yeni Mülk Ekle
│   └── /[id]             → Mülk Düzenle
├── /owners               → Mülk Sahibi Yönetimi
│   ├── /new              → Yeni Sahip Ekle
│   └── /[id]             → Sahip Düzenle + Araç/İletişim
├── /meters               → Sayaç/Abonelik Bilgileri
│   └── /[unitId]         → Sayaç Detay/Düzenle
├── /dues                 → Aidat Yönetimi
│   ├── /                 → Aidat Listesi (filtreli)
│   └── /create           → Toplu Aidat Tanımla (yıl/ay bazlı)
├── /requests             → Talep Yönetimi
│   ├── /                 → Talep Listesi (bekleyen/onaylı/red/arşiv)
│   └── /[id]             → Talep Detay + Durum Güncelleme
├── /services             → Hizmet Operasyonlar (temizlik, araç, özel istek)
│   └── /[id]             → Hizmet Detay
├── /announcements        → Duyurular
│   ├── /                 → Duyuru Listesi
│   ├── /new              → Yeni Duyuru
│   └── /[id]             → Duyuru Düzenle
├── /reservations         → Rezervasyon Yönetimi
│   ├── /                 → Rezervasyon Listesi + Takvim Görünümü
│   └── /[id]             → Rezervasyon Detay
└── /reports              → Raporlar
    ├── /dues             → Aidat Raporu
    ├── /requests         → Talep Raporu
    └── /reservations     → Rezervasyon Doluluk Raporu
```

### 3. KDK & MÜLK SAHİBİ PORTALI
```
/portal
├── /dashboard            → Kişisel Özet (bekleyen aidat, talepler)
├── /dues                 → Aidatlarım (liste + durum)
├── /requests             → Taleplerim
│   ├── /                 → Talep Listesi (kendi kayıtları)
│   └── /new              → Yeni Talep Oluştur
├── /meters               → Sayaç Bilgilerim (sadece görüntüleme)
└── /announcements        → Duyurular (site bazlı)
```

### 4. REZERVASYON PORTALI
```
/reservation
├── /                     → Konut + Tarih Seçimi (ana sayfa)
├── /calendar             → Takvim Görünümü (doluluk)
├── /my-reservations      → Rezervasyonlarım
└── /[id]                 → Rezervasyon Detay + İptal
```

---

## 🏗️ Klasör Yapısı

```
/home/user/NexSite/
├── .env.local                      # Environment variables
├── .env.example                    # Env template
├── .eslintrc.json
├── .gitignore
├── next.config.js
├── package.json
├── tailwind.config.ts
├── tsconfig.json
├── prisma/
│   ├── schema.prisma               # Database schema
│   ├── seed.ts                     # Seed data
│   └── migrations/                 # Auto-generated
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Root layout
│   │   ├── page.tsx                # Landing/redirect
│   │   ├── (auth)/                 # Auth route group
│   │   │   ├── login/
│   │   │   │   └── page.tsx
│   │   │   └── layout.tsx
│   │   ├── (admin)/                # Admin portal route group
│   │   │   ├── admin/
│   │   │   │   ├── dashboard/
│   │   │   │   ├── sites/
│   │   │   │   ├── units/
│   │   │   │   ├── owners/
│   │   │   │   ├── meters/
│   │   │   │   ├── dues/
│   │   │   │   ├── requests/
│   │   │   │   ├── services/
│   │   │   │   ├── announcements/
│   │   │   │   ├── reservations/
│   │   │   │   └── reports/
│   │   │   └── layout.tsx          # Admin sidebar layout
│   │   ├── (portal)/               # Owner/KDK portal route group
│   │   │   ├── portal/
│   │   │   │   ├── dashboard/
│   │   │   │   ├── dues/
│   │   │   │   ├── requests/
│   │   │   │   ├── meters/
│   │   │   │   └── announcements/
│   │   │   └── layout.tsx          # Portal sidebar layout
│   │   ├── (reservation)/          # Reservation portal route group
│   │   │   ├── reservation/
│   │   │   │   ├── page.tsx
│   │   │   │   ├── calendar/
│   │   │   │   ├── my-reservations/
│   │   │   │   └── [id]/
│   │   │   └── layout.tsx          # Reservation layout
│   │   └── api/
│   │       ├── auth/[...nextauth]/
│   │       └── [...other endpoints]/
│   ├── components/
│   │   ├── ui/                     # Base UI components
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Select.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Badge.tsx
│   │   │   ├── Table.tsx
│   │   │   ├── Modal.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   ├── EmptyState.tsx
│   │   │   └── Toast.tsx
│   │   ├── layouts/                # Layout components
│   │   │   ├── AdminSidebar.tsx
│   │   │   ├── PortalSidebar.tsx
│   │   │   └── Header.tsx
│   │   └── features/               # Feature-specific components
│   │       ├── sites/
│   │       ├── units/
│   │       ├── dues/
│   │       ├── requests/
│   │       └── reservations/
│   ├── lib/
│   │   ├── auth.ts                 # NextAuth config
│   │   ├── db.ts                   # Prisma client singleton
│   │   ├── utils.ts                # Helpers (cn, formatDate, etc.)
│   │   ├── validations/            # Zod schemas
│   │   │   ├── site.ts
│   │   │   ├── unit.ts
│   │   │   ├── dues.ts
│   │   │   └── reservation.ts
│   │   └── constants.ts            # Role enums, etc.
│   ├── services/                   # Business logic layer
│   │   ├── site.service.ts
│   │   ├── unit.service.ts
│   │   ├── dues.service.ts
│   │   ├── request.service.ts
│   │   ├── reservation.service.ts
│   │   └── erp.adapter.ts          # ERP integration adapter
│   ├── repositories/               # Data access layer
│   │   ├── site.repository.ts
│   │   ├── unit.repository.ts
│   │   ├── dues.repository.ts
│   │   ├── request.repository.ts
│   │   └── reservation.repository.ts
│   ├── middleware.ts               # RBAC + tenant scoping
│   └── types/
│       ├── auth.ts
│       ├── entities.ts
│       └── api.ts
└── public/
    └── images/
```

---

## 🔐 Auth & RBAC Stratejisi

**Seçim: NextAuth.js v5 (beta) + Credentials Provider**

### Roller
- `ADMIN`: Tüm sitelere erişim + yönetim yetkisi
- `KDK`: Atandığı site(ler)e erişim (sınırlı yönetim)
- `OWNER`: Sadece kendi mülk(ler)ine erişim

### Middleware
```typescript
// src/middleware.ts
export function middleware(request: NextRequest) {
  const session = await getServerSession(authOptions);

  // Route bazlı yetkilendirme
  if (request.nextUrl.pathname.startsWith('/admin')) {
    if (session?.user?.role !== 'ADMIN') {
      return NextResponse.redirect('/login');
    }
  }

  // Tenant scoping: siteId kontrolü (session'da saklanacak)
  // ...
}
```

---

## 🗄️ Database Schema (Prisma + MSSQL)

### Seçim: Prisma ORM
- MSSQL desteği güçlü
- Type-safe queries
- Migration kolay

### Temel Tablolar
```prisma
model Site {
  id          String   @id @default(cuid())
  name        String
  address     String?
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  units       Unit[]
  dues        Dues[]
  requests    Request[]
  announcements Announcement[]
  reservations  Reservation[]
}

model Unit {
  id          String   @id @default(cuid())
  siteId      String
  site        Site     @relation(fields: [siteId], references: [id])

  block       String?
  floor       Int?
  doorNo      String
  rooms       Int?
  area        Float?

  ownerships  Ownership[]
  meters      MeterInfo?
  dues        Dues[]
  requests    Request[]
  reservations Reservation[]

  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

model User {
  id            String   @id @default(cuid())
  email         String   @unique
  passwordHash  String
  name          String
  phone         String?
  role          Role     @default(OWNER)

  ownerships    Ownership[]
  requests      Request[]
  reservations  Reservation[]
  auditLogs     AuditLog[]

  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
}

enum Role {
  ADMIN
  KDK
  OWNER
}

model Ownership {
  id        String   @id @default(cuid())
  userId    String
  user      User     @relation(fields: [userId], references: [id])
  unitId    String
  unit      Unit     @relation(fields: [unitId], references: [id])
  siteId    String   // Direct reference for easier queries

  vehiclePlates String? // JSON array as string

  createdAt DateTime @default(now())

  @@unique([userId, unitId])
}

model MeterInfo {
  id              String   @id @default(cuid())
  unitId          String   @unique
  unit            Unit     @relation(fields: [unitId], references: [id])

  waterSubNo      String?
  electricSubNo   String?
  internetSubNo   String?

  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt
}

model Dues {
  id          String   @id @default(cuid())
  siteId      String
  site        Site     @relation(fields: [siteId], references: [id])
  unitId      String?
  unit        Unit?    @relation(fields: [unitId], references: [id])

  year        Int
  month       Int?     // Null = yıllık
  amount      Float
  dueDate     DateTime
  status      DuesStatus @default(PENDING)
  paidAt      DateTime?

  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

enum DuesStatus {
  PENDING
  PAID
  OVERDUE
}

model Request {
  id              String   @id @default(cuid())
  siteId          String
  site            Site     @relation(fields: [siteId], references: [id])
  unitId          String?
  unit            Unit?    @relation(fields: [unitId], references: [id])
  createdByUserId String
  createdBy       User     @relation(fields: [createdByUserId], references: [id])

  category        String
  preferredDate   DateTime?
  note            String?
  status          RequestStatus @default(PENDING)
  price           Float?

  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt
}

enum RequestStatus {
  PENDING
  APPROVED
  COMPLETED
  REJECTED
}

model Announcement {
  id          String   @id @default(cuid())
  siteId      String
  site        Site     @relation(fields: [siteId], references: [id])

  title       String
  content     String   // Rich text as string
  publishedAt DateTime @default(now())

  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

model Reservation {
  id          String   @id @default(cuid())
  siteId      String
  site        Site     @relation(fields: [siteId], references: [id])
  unitId      String
  unit        Unit     @relation(fields: [unitId], references: [id])

  startDate   DateTime
  endDate     DateTime
  createdByUserId String
  createdBy   User     @relation(fields: [createdByUserId], references: [id])

  status      ReservationStatus @default(CONFIRMED)

  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

enum ReservationStatus {
  CONFIRMED
  CANCELLED
}

model AuditLog {
  id        String   @id @default(cuid())
  userId    String?
  user      User?    @relation(fields: [userId], references: [id])

  action    String   // CREATE, UPDATE, DELETE
  entity    String   // Site, Unit, etc.
  entityId  String
  metadata  String?  // JSON string

  createdAt DateTime @default(now())
}

// ERP Integration (Event Outbox Pattern)
model OutboxEvent {
  id          String   @id @default(cuid())
  eventType   String   // DUES_CREATED, REQUEST_COMPLETED, etc.
  payload     String   // JSON string
  status      String   @default("PENDING") // PENDING, SENT, FAILED
  retryCount  Int      @default(0)

  createdAt   DateTime @default(now())
  processedAt DateTime?
}
```

---

## 🔗 ERP Entegrasyon İskeleti

**Yaklaşım: Event Outbox Pattern + HTTP Adapter**

```typescript
// src/services/erp.adapter.ts
export class ERPAdapter {
  async syncDues(duesId: string) {
    // Create outbox event
    await prisma.outboxEvent.create({
      data: {
        eventType: 'DUES_CREATED',
        payload: JSON.stringify({ duesId }),
      }
    });
  }

  // Background job will process outbox events
}
```

Background worker (ayrı process veya cron):
- OutboxEvent tablosundaki PENDING kayıtları çek
- ERP API'ye POST et
- Status'u SENT/FAILED olarak güncelle

---

## 🎨 UI Tasarım Sistemi

**TailwindCSS Temelli - Minimal & Modern**

### Renkler
```js
// tailwind.config.ts
colors: {
  primary: '#3B82F6',    // blue-500
  success: '#10B981',    // green-500
  warning: '#F59E0B',    // amber-500
  danger: '#EF4444',     // red-500
  gray: {
    50: '#F9FAFB',
    100: '#F3F4F6',
    200: '#E5E7EB',
    300: '#D1D5DB',
    500: '#6B7280',
    700: '#374151',
    900: '#111827',
  }
}
```

### Component Örnekleri
- **Button**: primary/secondary/ghost variants, size sm/md/lg
- **Card**: `rounded-2xl shadow-sm bg-white p-6`
- **Input**: `border rounded-lg focus:ring-2 focus:ring-primary`
- **Badge**: pill shape, status colors
- **Table**: striped rows, hover effect

---

## 📦 Data Fetching Stratejisi

**Seçim: Server Actions (primary) + Route Handlers (complex queries)**

### Server Actions
```typescript
// src/app/(admin)/admin/sites/actions.ts
'use server';

export async function createSite(data: FormData) {
  const session = await getServerSession(authOptions);
  if (session?.user?.role !== 'ADMIN') {
    throw new Error('Unauthorized');
  }

  const validated = siteSchema.parse(Object.fromEntries(data));
  return await siteService.create(validated);
}
```

### Route Handlers
API routes for complex queries, external integrations:
```typescript
// src/app/api/reports/dues/route.ts
export async function GET(request: Request) {
  // Complex report logic
}
```

---

## ✅ Validasyon

**Zod** schemas for all forms and API inputs:

```typescript
// src/lib/validations/site.ts
import { z } from 'zod';

export const siteSchema = z.object({
  name: z.string().min(2, 'En az 2 karakter'),
  address: z.string().optional(),
});

export type SiteInput = z.infer<typeof siteSchema>;
```

---

## 📱 Responsive Tasarım

- **Mobile**: Hamburger menu → Drawer
- **Desktop**: Fixed sidebar (280px)
- **Breakpoints**: Tailwind defaults (sm: 640px, md: 768px, lg: 1024px)

---

## 🚀 Deployment Hazırlığı

- `.env.example` ile environment template
- `prisma migrate deploy` for production migrations
- MSSQL connection string format:
  ```
  DATABASE_URL="sqlserver://HOST:1433;database=nexsite;user=sa;password=PASSWORD;encrypt=true"
  ```

---

**Sonraki Adım**: Next.js projesini başlatma ve temel yapıyı kurma.
