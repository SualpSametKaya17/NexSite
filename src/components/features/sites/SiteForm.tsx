// Site Form Component
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { siteSchema, SiteInput } from '@/lib/validations/site';
import { createSite, updateSite } from './actions';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Site } from '@prisma/client';

interface SiteFormProps {
  site?: Site;
}

export function SiteForm({ site }: SiteFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SiteInput>({
    resolver: zodResolver(siteSchema),
    defaultValues: {
      name: site?.name || '',
      address: site?.address || '',
    },
  });

  const onSubmit = async (data: SiteInput) => {
    setLoading(true);
    setError('');

    try {
      if (site) {
        await updateSite(site.id, data);
      } else {
        await createSite(data);
      }
      router.push('/admin/sites');
      router.refresh();
    } catch (err: any) {
      setError(err.message || 'Bir hata oluştu');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input
        label="Site Adı"
        {...register('name')}
        error={errors.name?.message}
        placeholder="Örn: Palmiye Evleri"
        required
      />

      <Input
        label="Adres"
        {...register('address')}
        error={errors.address?.message}
        placeholder="Örn: Ataşehir, İstanbul"
      />

      {error && (
        <div className="p-3 bg-danger-50 border border-danger-200 text-danger-700 rounded-lg text-sm">
          {error}
        </div>
      )}

      <div className="flex gap-3">
        <Button type="submit" loading={loading}>
          {site ? 'Güncelle' : 'Oluştur'}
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
