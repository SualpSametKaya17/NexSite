// Reservation Form Component
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { reservationSchema, ReservationInput } from '@/lib/validations/reservation';
import { createReservation } from './actions';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Site, Unit } from '@prisma/client';

interface ReservationFormProps {
  sites: (Site & { units: Unit[] })[];
  userId: string;
}

export function ReservationForm({ sites, userId }: ReservationFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selectedSiteId, setSelectedSiteId] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<ReservationInput>({
    resolver: zodResolver(reservationSchema),
  });

  const siteId = watch('siteId');
  const selectedSite = sites.find((s) => s.id === siteId);
  const units = selectedSite?.units || [];

  const onSubmit = async (data: ReservationInput) => {
    setLoading(true);
    setError('');

    try {
      await createReservation(data, userId);
      router.push('/reservation/my-reservations');
      router.refresh();
    } catch (err: any) {
      setError(err.message || 'Bir hata oluştu');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Select
        label="Site"
        {...register('siteId')}
        error={errors.siteId?.message}
        options={sites.map((s) => ({ value: s.id, label: s.name }))}
        required
        onChange={(e) => setSelectedSiteId(e.target.value)}
      />

      {selectedSite && (
        <Select
          label="Konut"
          {...register('unitId')}
          error={errors.unitId?.message}
          options={units.map((u) => ({
            value: u.id,
            label: `${u.block || ''} ${u.doorNo} - ${u.rooms || 0} oda`.trim(),
          }))}
          required
        />
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="Başlangıç Tarihi"
          type="date"
          {...register('startDate')}
          error={errors.startDate?.message}
          required
        />

        <Input
          label="Bitiş Tarihi"
          type="date"
          {...register('endDate')}
          error={errors.endDate?.message}
          required
        />
      </div>

      <div className="p-4 bg-primary-50 border border-primary-200 rounded-lg text-sm text-primary-700">
        <p className="font-medium mb-1">İptal Kuralları:</p>
        <ul className="list-disc list-inside space-y-1">
          <li>Rezervasyonlar oluşturulduktan sonra iptal edilebilir</li>
          <li>Çakışan tarihler sistem tarafından otomatik engellenir</li>
          <li>Tarih değişiklikleri için yeni rezervasyon oluşturmanız gerekir</li>
        </ul>
      </div>

      {error && (
        <div className="p-3 bg-danger-50 border border-danger-200 text-danger-700 rounded-lg text-sm">
          {error}
        </div>
      )}

      <div className="flex gap-3">
        <Button type="submit" loading={loading}>
          Rezervasyon Oluştur
        </Button>
        <Button
          type="button"
          variant="ghost"
          onClick={() => router.back()}
        >
          İptal
        </Button>
      </div>
    </form>
  );
}
