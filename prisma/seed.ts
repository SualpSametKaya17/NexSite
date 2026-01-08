// Database Seed
import { PrismaClient, Role } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create users
  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@nexsite.com' },
    update: {},
    create: {
      email: 'admin@nexsite.com',
      passwordHash: await bcrypt.hash('admin123', 10),
      name: 'Admin User',
      phone: '+90 532 111 1111',
      role: Role.ADMIN,
    },
  });

  const kdkUser = await prisma.user.upsert({
    where: { email: 'kdk@nexsite.com' },
    update: {},
    create: {
      email: 'kdk@nexsite.com',
      passwordHash: await bcrypt.hash('kdk123', 10),
      name: 'KDK User',
      phone: '+90 532 222 2222',
      role: Role.KDK,
    },
  });

  const ownerUser = await prisma.user.upsert({
    where: { email: 'owner@nexsite.com' },
    update: {},
    create: {
      email: 'owner@nexsite.com',
      passwordHash: await bcrypt.hash('owner123', 10),
      name: 'Mülk Sahibi',
      phone: '+90 532 333 3333',
      role: Role.OWNER,
    },
  });

  console.log('✅ Users created');

  // Create sites
  const site1 = await prisma.site.create({
    data: {
      name: 'Palmiye Evleri',
      address: 'Ataşehir, İstanbul',
    },
  });

  const site2 = await prisma.site.create({
    data: {
      name: 'Gül Bahçesi Sitesi',
      address: 'Çankaya, Ankara',
    },
  });

  console.log('✅ Sites created');

  // Create units
  const unit1 = await prisma.unit.create({
    data: {
      siteId: site1.id,
      block: 'A',
      floor: 3,
      doorNo: '301',
      rooms: 3,
      area: 120.5,
    },
  });

  const unit2 = await prisma.unit.create({
    data: {
      siteId: site1.id,
      block: 'B',
      floor: 5,
      doorNo: '502',
      rooms: 4,
      area: 150.0,
    },
  });

  const unit3 = await prisma.unit.create({
    data: {
      siteId: site2.id,
      block: 'C',
      floor: 1,
      doorNo: '101',
      rooms: 2,
      area: 85.0,
    },
  });

  console.log('✅ Units created');

  // Create ownerships
  await prisma.ownership.create({
    data: {
      userId: kdkUser.id,
      unitId: unit1.id,
      siteId: site1.id,
      vehiclePlates: JSON.stringify(['34 ABC 123']),
    },
  });

  await prisma.ownership.create({
    data: {
      userId: ownerUser.id,
      unitId: unit2.id,
      siteId: site1.id,
      vehiclePlates: JSON.stringify(['34 XYZ 789', '06 DEF 456']),
    },
  });

  console.log('✅ Ownerships created');

  // Create meter info
  await prisma.meterInfo.create({
    data: {
      unitId: unit1.id,
      waterSubNo: 'SU-12345',
      electricSubNo: 'EL-67890',
      internetSubNo: 'INT-11111',
    },
  });

  await prisma.meterInfo.create({
    data: {
      unitId: unit2.id,
      waterSubNo: 'SU-54321',
      electricSubNo: 'EL-09876',
      internetSubNo: 'INT-22222',
    },
  });

  console.log('✅ Meter info created');

  // Create dues
  await prisma.dues.createMany({
    data: [
      {
        siteId: site1.id,
        unitId: unit1.id,
        year: 2025,
        month: 1,
        amount: 1500,
        dueDate: new Date('2025-01-10'),
        status: 'PAID',
        paidAt: new Date('2025-01-08'),
      },
      {
        siteId: site1.id,
        unitId: unit2.id,
        year: 2025,
        month: 1,
        amount: 2000,
        dueDate: new Date('2025-01-10'),
        status: 'PENDING',
      },
      {
        siteId: site1.id,
        unitId: unit1.id,
        year: 2025,
        month: 2,
        amount: 1500,
        dueDate: new Date('2025-02-10'),
        status: 'PENDING',
      },
    ],
  });

  console.log('✅ Dues created');

  // Create requests
  await prisma.request.createMany({
    data: [
      {
        siteId: site1.id,
        unitId: unit1.id,
        createdByUserId: kdkUser.id,
        category: 'Bakım ve Onarım',
        note: 'Muslukta sızıntı var, kontrol edilmesi gerekiyor.',
        status: 'PENDING',
      },
      {
        siteId: site1.id,
        unitId: unit2.id,
        createdByUserId: ownerUser.id,
        category: 'Temizlik',
        preferredDate: new Date('2025-01-15'),
        note: 'Ortak alan temizliği talep ediyorum.',
        status: 'APPROVED',
      },
    ],
  });

  console.log('✅ Requests created');

  // Create announcements
  await prisma.announcement.createMany({
    data: [
      {
        siteId: site1.id,
        title: 'Site Toplantısı',
        content: 'Değerli site sakinleri, 20 Ocak Cumartesi günü saat 14:00\'te site toplantımız yapılacaktır.',
        publishedAt: new Date(),
      },
      {
        siteId: site2.id,
        title: 'Elektrik Kesintisi',
        content: 'Yarın saat 09:00-12:00 arası planlı elektrik kesintisi olacaktır.',
        publishedAt: new Date(),
      },
    ],
  });

  console.log('✅ Announcements created');

  // Create reservations
  await prisma.reservation.create({
    data: {
      siteId: site1.id,
      unitId: unit1.id,
      createdByUserId: kdkUser.id,
      startDate: new Date('2025-02-01'),
      endDate: new Date('2025-02-07'),
      status: 'CONFIRMED',
    },
  });

  console.log('✅ Reservations created');

  console.log('🎉 Seeding completed!');
  console.log('\n📝 Test credentials:');
  console.log('Admin: admin@nexsite.com / admin123');
  console.log('KDK: kdk@nexsite.com / kdk123');
  console.log('Owner: owner@nexsite.com / owner123');
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
