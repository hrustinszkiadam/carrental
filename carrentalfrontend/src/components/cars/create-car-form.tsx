import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useEffect, useReducer, useState } from 'react';
import { api } from '../../lib/api';
import type { MutationStatusType } from '../../lib/definitions';
import { handleApiError } from '../../lib/utils';

const initialFormData = {
  license_plate_number: '',
  brand: '',
  model: '',
  daily_cost: 10000,
};

export default function CreateCarForm() {
  const [formData, setFormData] = useReducer(
    (prev: typeof initialFormData, action: Partial<typeof initialFormData>) => ({
      ...prev,
      ...action,
    }),
    initialFormData,
  );
  const [createCarMutationStatus, setCreateCarMutationStatus] = useState<MutationStatusType | null>(
    null,
  );

  const queryClient = useQueryClient();
  const createCarMutation = useMutation({
    mutationFn: async () => {
      try {
        await api.post(`/cars`, formData);
      } catch (e) {
        handleApiError(e);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['cars'],
      });

      setFormData(initialFormData);
      setCreateCarMutationStatus({
        type: 'success',
        message: 'Sikeres autó felvétel!',
      });
    },
    onError: (error) => {
      setCreateCarMutationStatus({
        type: 'error',
        message: error.message,
      });
    },
  });

  useEffect(() => {
    if (!createCarMutationStatus || createCarMutationStatus.type === 'error') return;

    const timeout = setTimeout(() => {
      setCreateCarMutationStatus(null);
    }, 3000);

    return () => {
      clearTimeout(timeout);
    };
  }, [createCarMutationStatus]);

  return (
    <section
      id='new-car'
      className='flex w-full flex-col gap-8'
    >
      <h2 className='text-3xl font-semibold'>Új autó felvétele</h2>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          e.stopPropagation();
          createCarMutation.mutate();
        }}
        className='mx-auto flex w-full flex-col gap-4 md:max-w-2/3 lg:max-w-1/2'
      >
        {createCarMutationStatus && (
          <span
            className={`block w-full rounded-lg border-2 p-2 text-center font-medium ${createCarMutationStatus.type === 'success' ? 'border-green-900 bg-green-200 text-green-700' : 'border-red-900 bg-red-200 text-red-700'}`}
          >
            {createCarMutationStatus.message}
          </span>
        )}
        <div className='flex w-full flex-col gap-2'>
          <label
            htmlFor='car-plate'
            className='text-lg font-medium'
          >
            Rendszám
          </label>
          <input
            type='text'
            id='car-plate'
            placeholder='ABC-123'
            className='rounded-xl border border-gray-400 px-4 py-2 focus:outline-sky-900'
            value={formData.license_plate_number}
            onChange={(e) => setFormData({ license_plate_number: e.target.value })}
          />
        </div>
        <div className='flex w-full flex-col gap-2'>
          <label
            htmlFor='car-brand'
            className='text-lg font-medium'
          >
            Márka
          </label>
          <input
            type='text'
            id='car-brand'
            placeholder='Toyota'
            className='rounded-xl border border-gray-400 px-4 py-2 focus:outline-sky-900'
            value={formData.brand}
            onChange={(e) => setFormData({ brand: e.target.value })}
          />
        </div>
        <div className='flex w-full flex-col gap-2'>
          <label
            htmlFor='car-model'
            className='text-lg font-medium'
          >
            Modell
          </label>
          <input
            type='text'
            id='car-model'
            placeholder='Yaris'
            className='rounded-xl border border-gray-400 px-4 py-2 focus:outline-sky-900'
            value={formData.model}
            onChange={(e) => setFormData({ model: e.target.value })}
          />
        </div>
        <div className='flex w-full flex-col gap-2'>
          <label
            htmlFor='car-daily-cost'
            className='text-lg font-medium'
          >
            Napidíj (Ft)
          </label>
          <input
            type='number'
            id='car-daily-cost'
            className='rounded-xl border border-gray-400 px-4 py-2 focus:outline-sky-900'
            value={formData.daily_cost}
            onChange={(e) => setFormData({ daily_cost: parseInt(e.target.value) })}
          />
        </div>
        <button className='mt-2'>Autó felvétele</button>
      </form>
    </section>
  );
}
