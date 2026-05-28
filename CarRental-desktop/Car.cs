namespace CarRental_desktop
{
    public class Car(int id, string license_plate_number, string brand, string model, int daily_cost)
    {
        public int Id { get; } = id;
        public string LicensePlateNumber { get; } = license_plate_number;
        public string Brand { get; } = brand;
        public string Model { get; } = model;

        public int DailyCost { get; } = daily_cost;

        public override string ToString()
        {
            return $"{this.LicensePlateNumber} - {this.Brand} - {this.Model} - {this.DailyCost} Ft";
        }
    }
}
