import CarList from './components/cars/car-list';
import CreateCarForm from './components/cars/create-car-form';

export default function App() {
  return (
    <div className='container mx-auto flex flex-col gap-16 p-8'>
      <header className='flex flex-col gap-8'>
        <nav className='mx-auto flex w-full max-w-7xl items-center gap-4 text-lg font-medium'>
          <a href='#new-car'>Új autó felvétele</a>
          <a
            href='https://petrik.hu'
            target='_blank'
          >
            Petrik honlap
          </a>
        </nav>
        <h1 className='text-4xl font-bold'>Petrik Autókölcsönző</h1>
      </header>
      <main className='flex w-full flex-col gap-16'>
        <CarList />
        <CreateCarForm />
      </main>
      <footer className='text-lg font-medium'>
        <span>Készítette: Hrustinszki Ádám</span>
      </footer>
    </div>
  );
}
