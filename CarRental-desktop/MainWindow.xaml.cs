using System.Windows;

namespace CarRental_desktop
{
    /// <summary>
    /// Interaction logic for MainWindow.xaml
    /// </summary>
    public partial class MainWindow : Window
    {
        private List<Car> cars = [];
        public MainWindow()
        {
            InitializeComponent();
            LoadData();
        }

        private void LoadData()
        {
            try
            {
                CarGrid.SelectedItem = null;
                CarGrid.ItemsSource = null;
                this.cars = Database.FindAllCars();
                CarGrid.ItemsSource = this.cars;
            } catch(Exception ex)
            {
                MessageBox.Show($"Hiba az adatbázishoz való csatlakozásnál: {ex.Message}", "Hiba", MessageBoxButton.OK, MessageBoxImage.Error);
                Application.Current.Shutdown();
            }
        }

        private void DeleteCarHandler(object sender, RoutedEventArgs e)
        {
            Car? selected = (Car?)CarGrid.SelectedItem;

            if(selected == null)
            {
                MessageBox.Show($"Törléshez először válasszon ki autót", "Figyelmeztetés", MessageBoxButton.OK, MessageBoxImage.Warning);
                return;
            }

            if(MessageBox.Show($"Biztos szeretné törölni a kiválasztott autót?", "Megerősítés", MessageBoxButton.YesNo, MessageBoxImage.Question) != MessageBoxResult.Yes)
            {
                CarGrid.SelectedItem = null;
                return;
            }

            try
            {
                Database.DeleteCar(selected.Id);
            } catch (Exception ex)
            {
                MessageBox.Show($"Sikertelen törlés: {ex.Message}", "Hiba", MessageBoxButton.OK, MessageBoxImage.Error);
                return;
            }

            LoadData();
            MessageBox.Show($"Sikeres törlés", "Info", MessageBoxButton.OK, MessageBoxImage.Information);
        }
    }
}