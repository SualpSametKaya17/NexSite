# NexSite Kurulum Kılavuzu

Bu rehber, NexSite projesinin kurulumu ve çalıştırılması için adım adım talimatları içerir.

## 📋 Gereksinimler

- Node.js 18.x veya üstü
- Microsoft SQL Server (2019 veya üstü)
- npm veya yarn paket yöneticisi

## 🛠️ Kurulum Adımları

### 1. Proje Dosyalarını İndirin

```bash
git clone <repository-url>
cd NexSite
```

### 2. Bağımlılıkları Yükleyin

```bash
npm install
```

### 3. SQL Server Kurulumu

#### Windows için:
1. SQL Server Express'i indirin ve kurun
2. SQL Server Management Studio (SSMS) kurun
3. SQL Server Authentication'ı etkinleştirin
4. `sa` kullanıcısı için güçlü bir şifre belirleyin

#### macOS/Linux için Docker:
```bash
docker run -e "ACCEPT_EULA=Y" -e "SA_PASSWORD=YourStrong@Password" \
  -p 1433:1433 --name nexsite-sql \
  -d mcr.microsoft.com/mssql/server:2019-latest
```

### 4. Veritabanı Oluşturun

SQL Server'a bağlanın ve yeni veritabanı oluşturun:

```sql
CREATE DATABASE nexsite;
GO
```

### 5. Environment Variables Ayarlayın

`.env.example` dosyasını `.env.local` olarak kopyalayın:

```bash
cp .env.example .env.local
```

`.env.local` dosyasını düzenleyin:

```env
# SQL Server bağlantı bilgilerinizi girin
DATABASE_URL="sqlserver://localhost:1433;database=nexsite;user=sa;password=YourStrong@Password;encrypt=true;trustServerCertificate=true"

# NextAuth için güvenli bir secret üretin (min 32 karakter)
NEXTAUTH_SECRET="$(openssl rand -base64 32)"
NEXTAUTH_URL="http://localhost:3000"
```

### 6. Prisma Client Oluşturun

```bash
npm run db:generate
```

### 7. Veritabanı Schema'sını Oluşturun

```bash
npm run db:push
```

Bu komut tüm tabloları oluşturacaktır.

### 8. Veritabanını Seed Edin (Test Verisi)

```bash
npm run db:seed
```

Bu komut örnek siteler, kullanıcılar, konutlar ve diğer test verilerini ekleyecektir.

### 9. Development Server'ı Başlatın

```bash
npm run dev
```

Tarayıcınızda `http://localhost:3000` adresine gidin.

## 👤 Test Kullanıcıları

Seed işleminden sonra aşağıdaki kullanıcılarla giriş yapabilirsiniz:

| Rol | Email | Şifre | Portal |
|-----|-------|-------|--------|
| Admin | admin@nexsite.com | admin123 | /admin |
| KDK | kdk@nexsite.com | kdk123 | /portal |
| Mülk Sahibi | owner@nexsite.com | owner123 | /portal |

## 🔧 Yaygın Sorunlar ve Çözümleri

### Bağlantı Hatası: "Login failed for user 'sa'"

**Çözüm**: SQL Server Authentication'ın etkin olduğundan ve şifrenin doğru olduğundan emin olun.

```sql
-- SQL Server'da çalıştırın
ALTER LOGIN sa ENABLE;
GO
ALTER LOGIN sa WITH PASSWORD = 'YourNewStrongPassword';
GO
```

### Bağlantı Hatası: "Connection refused"

**Çözüm**: SQL Server'ın çalıştığından ve TCP/IP protokolünün etkin olduğundan emin olun.

Windows'ta:
1. SQL Server Configuration Manager'ı açın
2. SQL Server Network Configuration > Protocols
3. TCP/IP'yi etkinleştirin
4. SQL Server servisini yeniden başlatın

### Prisma Generate Hatası

**Çözüm**: node_modules ve .next klasörlerini silip tekrar yükleyin:

```bash
rm -rf node_modules .next
npm install
npm run db:generate
```

### Port 3000 Kullanımda

**Çözüm**: Farklı bir port kullanın:

```bash
PORT=3001 npm run dev
```

## 📊 Veritabanı Yönetimi

### Prisma Studio ile Veri Görüntüleme

```bash
npm run db:studio
```

Tarayıcıda `http://localhost:5555` açılacaktır.

### Yeni Migration Oluşturma

```bash
npm run db:migrate
```

Migration adı için anlamlı bir isim girin (örn: "add_user_profile").

### Production Migration

Production ortamında:

```bash
npx prisma migrate deploy
```

## 🚀 Production Build

### Build Oluşturma

```bash
npm run build
```

### Production Server Başlatma

```bash
npm start
```

## 🔐 Production Ortamı için Güvenlik

1. **Güçlü şifreler kullanın**:
   - SQL Server şifresi en az 16 karakter
   - NEXTAUTH_SECRET en az 32 karakter

2. **HTTPS kullanın**:
   - Production'da mutlaka SSL/TLS sertifikası kullanın

3. **Environment variables'ı güvenli tutun**:
   - `.env.local` dosyasını asla git'e eklemeyin
   - Production ortamında environment variables'ı güvenli bir şekilde yönetin

4. **SQL Server güvenliği**:
   - `sa` kullanıcısı yerine özel bir kullanıcı oluşturun
   - Minimum gerekli yetkileri verin

## 📝 Ek Notlar

### Database Backup

Düzenli olarak veritabanı yedeği alın:

```sql
BACKUP DATABASE nexsite
TO DISK = 'C:\Backups\nexsite_backup.bak'
WITH FORMAT;
```

### ERP Entegrasyonu

ERP entegrasyonunu aktif etmek için:

1. `.env.local` dosyasına ERP bilgilerini ekleyin
2. Cron job ayarlayın:

```bash
# Her 5 dakikada bir çalışsın
*/5 * * * * curl -X POST http://your-domain.com/api/erp/process -H "Authorization: Bearer your-cron-secret"
```

## 🆘 Yardım

Sorun yaşıyorsanız:

1. README.md dosyasını kontrol edin
2. ARCHITECTURE.md dosyasını inceleyin
3. GitHub Issues'da arama yapın
4. Yeni bir issue oluşturun

## 📞 İletişim

Teknik destek için: support@nexsite.com
