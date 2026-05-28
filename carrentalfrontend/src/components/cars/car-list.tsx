import { useQuery } from '@tanstack/react-query';
import { api } from '../../lib/api';
import type { Car } from '../../lib/definitions';
import { handleApiError } from '../../lib/utils';
import CarCard from './car-card';

export default function CarList() {
  const {
    data: cars,
    isPending,
    error,
  } = useQuery({
    queryKey: ['cars'],
    queryFn: async () => {
      try {
        const response = await api.get('/cars');
        return response.data as Car[];
      } catch (e) {
        handleApiError(e);
        return [];
      }
    },
  });

  if (isPending) {
    return <span className='block w-full text-center text-lg font-medium'>Betöltés...</span>;
  }

  if (error) {
    return (
      <span className='block w-full text-center text-lg font-medium text-red-900'>
        {error.message}
      </span>
    );
  }

  return (
    <section className='grid grid-cols-1 gap-16 md:grid-cols-2 lg:grid-cols-3'>
      {cars.map((car) => (
        <CarCard
          car={car}
          key={car.id}
        />
      ))}
    </section>
  );
}
