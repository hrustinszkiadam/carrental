import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { Car, MutationStatusType } from '../../lib/definitions';
import { useEffect, useState } from 'react';
import { handleApiError } from '../../lib/utils';
import { api } from '../../lib/api';

export default function CarCard({ car }: { car: Car }) {
  const [rentMutationStatus, setRentMutationStatus] = useState<MutationStatusType | null>(null);

  const queryClient = useQueryClient();
  const rentMutation = useMutation({
    mutationFn: async () => {
      try {
        await api.post(`/cars/${car.id}/rent`);
      } catch (e) {
        handleApiError(e);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['cars'],
      });

      setRentMutationStatus({
        type: 'success',
        message: 'Sikeres kölcsönzés!',
      });
    },
    onError: (error) => {
      setRentMutationStatus({
        type: 'error',
        message: error.message,
      });
    },
  });

  useEffect(() => {
    if (!rentMutationStatus) return;

    const timeout = setTimeout(() => {
      setRentMutationStatus(null);
    }, 3000);

    return () => {
      clearTimeout(timeout);
    };
  }, [rentMutationStatus]);

  return (
    <article className='flex flex-col justify-between gap-4 rounded-2xl border border-gray-300 p-8'>
      <div className='flex w-full flex-col gap-2'>
        <h3 className='mb-2 text-2xl font-semibold'>{car.license_plate_number}</h3>
        <span>Márka: {car.brand}</span>
        <span>Modell: {car.model}</span>
        <span>Napidíj: {car.daily_cost} Ft</span>
        <img
          src={`/images/${car.brand.toLowerCase()}_${car.model.toLowerCase()}.png`}
          alt={`${car.brand} ${car.model}`}
          className='mt-2'
        />
      </div>
      <div className='flex w-full flex-col gap-2'>
        <button onClick={() => rentMutation.mutate()}>Kölcsönzés</button>
        {rentMutationStatus && (
          <span
            className={`block w-full rounded-lg border-2 p-2 text-center font-medium ${rentMutationStatus.type === 'success' ? 'border-green-900 bg-green-200 text-green-700' : 'border-red-900 bg-red-200 text-red-700'}`}
          >
            {rentMutationStatus.message}
          </span>
        )}
      </div>
    </article>
  );
}
