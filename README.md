# NexSite - Multi-Tenant Site Management System

Modern, multi-tenant site management and reservation portal built with Next.js 14, TypeScript, and Prisma.

## 🎯 Features

### 3 Portal System
1. **Admin Portal** - Complete site management
2. **KDK & Owner Portal** - Resident portal for dues and requests
3. **Reservation Portal** - Unit reservation with conflict prevention

### Key Capabilities
- ✅ Multi-tenant architecture (4+ sites support)
- ✅ Role-based access control (RBAC)
- ✅ Site & unit management
- ✅ Dues tracking and payment status
- ✅ Service request management
- ✅ Reservation system with conflict detection
- ✅ Announcements system
- ✅ Meter information tracking
- ✅ Audit logging
- ✅ ERP integration skeleton (Event Outbox Pattern)

## 🏗️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript (strict mode)
- **Database**: Microsoft SQL Server
- **ORM**: Prisma
- **Authentication**: NextAuth.js v4
- **Styling**: TailwindCSS
- **Forms**: React Hook Form + Zod
- **Icons**: Lucide React

## 📦 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── (admin)/           # Admin portal route group
│   ├── (portal)/          # Owner/KDK portal route group
│   ├── (reservation)/     # Reservation portal route group
│   └── (auth)/            # Authentication routes
├── components/
│   ├── ui/                # Reusable UI components
│   ├── layouts/           # Layout components
│   └── features/          # Feature-specific components
├── lib/
│   ├── validations/       # Zod schemas
│   ├── auth.ts            # NextAuth config
│   ├── db.ts              # Prisma client
│   └── utils.ts           # Helper functions
├── services/              # Business logic layer
├── repositories/          # Data access layer
└── types/                 # TypeScript type definitions
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Microsoft SQL Server (local or remote)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd NexSite
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

Edit `.env.local` with your configuration:
```env
DATABASE_URL="sqlserver://localhost:1433;database=nexsite;user=sa;password=YourPassword;encrypt=true;trustServerCertificate=true"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-minimum-32-characters"
```

4. Generate Prisma client and run migrations:
```bash
npm run db:generate
npm run db:push
```

5. Seed the database:
```bash
npm run db:seed
```

6. Start the development server:
```bash
npm run dev
```

Visit http://localhost:3000

## 🔐 Default Test Users

After seeding, you can login with:

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@nexsite.com | admin123 |
| KDK | kdk@nexsite.com | kdk123 |
| Owner | owner@nexsite.com | owner123 |

## 📚 Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint

# Database scripts
npm run db:generate  # Generate Prisma client
npm run db:push      # Push schema to database
npm run db:migrate   # Create and run migrations
npm run db:seed      # Seed database with test data
npm run db:studio    # Open Prisma Studio
```

## 🗄️ Database Schema

### Core Models
- **Site** - Multi-tenant site/building information
- **Unit** - Individual units/apartments
- **User** - User accounts with role-based access
- **Ownership** - User-Unit relationships
- **Dues** - Payment tracking
- **Request** - Service requests
- **Reservation** - Unit reservations
- **Announcement** - Site-wide announcements
- **MeterInfo** - Utility meter information
- **AuditLog** - Action tracking
- **OutboxEvent** - ERP integration events

## 🔐 Authentication & Authorization

### Roles
- **ADMIN**: Full system access
- **KDK**: Site management access (assigned sites only)
- **OWNER**: Personal data access only

### Middleware Protection
Routes are protected via NextAuth middleware:
- `/admin/*` - Admin only
- `/portal/*` - KDK and Owner
- `/reservation/*` - All authenticated users

## 🔗 ERP Integration

The system includes an ERP integration skeleton using the **Event Outbox Pattern**:

1. Events are created in `OutboxEvent` table
2. Background worker processes pending events
3. Events are sent to ERP via HTTP API
4. Failed events are retried (max 3 attempts)

### Setup ERP Integration

1. Add ERP credentials to `.env.local`:
```env
ERP_API_URL="https://your-erp-api.com"
ERP_API_KEY="your-api-key"
CRON_SECRET="your-cron-secret"
```

2. Set up a cron job to process events:
```bash
curl -X POST http://localhost:3000/api/erp/process \
  -H "Authorization: Bearer your-cron-secret"
```

## 🎨 UI Design System

### Components
- **Button** - Primary, secondary, danger, ghost variants
- **Input/Select/Textarea** - Form inputs with labels and errors
- **Card** - Content containers with shadow
- **Table** - Data tables with hover effects
- **Badge** - Status indicators
- **Modal** - Dialog overlays
- **EmptyState** - Empty list placeholders

### Color Palette
- Primary: Blue (#3B82F6)
- Success: Green (#10B981)
- Warning: Amber (#F59E0B)
- Danger: Red (#EF4444)

## 📱 Responsive Design

- Mobile: Hamburger menu with drawer
- Desktop: Fixed sidebar (280px)
- Breakpoints: TailwindCSS defaults

## 🧪 Development Guidelines

### Code Standards
- TypeScript strict mode enabled
- ESLint + Prettier configured
- Functional components with hooks
- Server Components by default, Client Components when needed

### Architecture Layers
1. **UI Layer**: Pages and components
2. **Service Layer**: Business logic
3. **Repository Layer**: Data access
4. **Database Layer**: Prisma ORM

### Creating New Features

1. Define Zod validation schema in `src/lib/validations/`
2. Create repository in `src/repositories/`
3. Create service in `src/services/`
4. Create server actions in component features
5. Create page in appropriate route group
6. Add navigation to sidebar

## 🚢 Deployment

### Production Build
```bash
npm run build
npm start
```

### Environment Variables
Ensure all production environment variables are set:
- `DATABASE_URL` - Production MSSQL connection string
- `NEXTAUTH_SECRET` - Secure random string (min 32 chars)
- `NEXTAUTH_URL` - Production URL

### Database Migration
```bash
npx prisma migrate deploy
```

## 📄 License

MIT

## 🤝 Contributing

Contributions are welcome! Please follow the existing code style and architecture patterns.

## 📞 Support

For questions or issues, please create an issue in the repository.
