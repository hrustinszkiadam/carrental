namespace CarRental_desktop
{
    public class Statisztika
    {
        private List<Car> cars = [];
        public void Run()
        {
            LoadCars();

            DailyCostUnder20k();
            DoesHaveMoreExpensiveThan26k();
            MostExpensiveCar();
            BrandStatistics();
            IsCarMoreExpensiveThan25k();

            Console.WriteLine("\n\nNyomja meg az Entert a kilépéshez...");
            Console.ReadLine();
        }

        private void LoadCars()
        {
            try
            {
                cars = Database.FindAllCars();
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Hiba az adatbázishoz való csatlakozásnál: {ex.Message}");
                return;
            }
        }

        private void DailyCostUnder20k()
        {
            Console.WriteLine($"20.000 Ft-nál olcsóbb napidíjú autók száma: {this.cars.Count(x => x.DailyCost < 20000)}");
        }

        private void DoesHaveMoreExpensiveThan26k()
        {
            string result = this.cars.Any(x => x.DailyCost > 26000) ? "Van" : "Nincs";
            Console.WriteLine($"{result} az adatok között 26.000 Ft-nál drágább napidíjú autó");
        }

        private void MostExpensiveCar()
        {
            Car? mostExpensive = this.cars.MaxBy(x => x.DailyCost);
            if(mostExpensive == null)
            {
                Console.WriteLine("Nincsenek elérhető autók");
                return;
            }
            Console.WriteLine($"Legdrágább napidíjú autó: {mostExpensive.ToString()}");
        }

        private void BrandStatistics()
        {
            Dictionary<string, int> brandCounts = [];
            foreach (Car car in this.cars)
            {
                brandCounts[car.Brand] = brandCounts.GetValueOrDefault(car.Brand, 0) + 1;
            }

            Console.WriteLine("Autók száma:");
            foreach (var item in brandCounts)
            {
                Console.WriteLine($"\t{item.Key}: {item.Value}");
            }
        }

        private void IsCarMoreExpensiveThan25k()
        {
            Console.Write($"Adjon meg egy rendszámot: ");
            string carPlate = Console.ReadLine() ?? "";
            Car? car = this.cars.FirstOrDefault(x => x.LicensePlateNumber.Equals(carPlate, StringComparison.OrdinalIgnoreCase));

            if(car == null)
            {
                Console.WriteLine("Nincs ilyen autó");
                return;
            }

            Console.WriteLine($"A megadott autó napidíja {(car.DailyCost < 25000 ? "nem" : "")} nagyobb mint 25.000 Ft");
        }
    }
}
