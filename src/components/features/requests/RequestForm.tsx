// Request Form Component
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { requestSchema, RequestInput } from '@/lib/validations/request';
import { createRequest } from './actions';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Textarea } from '@/components/ui/Textarea';
import { REQUEST_CATEGORIES } from '@/lib/constants';
import { Site } from '@prisma/client';

interface RequestFormProps {
  sites: Site[];
  userId: string;
}

export function RequestForm({ sites, userId }: RequestFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RequestInput>({
    resolver: zodResolver(requestSchema),
  });

  const onSubmit = async (data: RequestInput) => {
    setLoading(true);
    setError('');

    try {
      await createRequest(data, userId);
      router.push('/portal/requests');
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
      />

      <Select
        label="Kategori"
        {...register('category')}
        error={errors.category?.message}
        options={REQUEST_CATEGORIES.map((c) => ({ value: c, label: c }))}
        required
      />

      <Input
        label="Tercih Edilen Tarih"
        type="date"
        {...register('preferredDate')}
        error={errors.preferredDate?.message}
      />

      <Textarea
        label="Not"
        {...register('note')}
        error={errors.note?.message}
        placeholder="Talebinizi detaylı açıklayın..."
        rows={5}
      />

      {error && (
        <div className="p-3 bg-danger-50 border border-danger-200 text-danger-700 rounded-lg text-sm">
          {error}
        </div>
      )}

      <div className="flex gap-3">
        <Button type="submit" loading={loading}>
          Talep Oluştur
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
