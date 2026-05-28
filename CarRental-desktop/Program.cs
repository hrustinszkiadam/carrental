namespace CarRental_desktop
{
    public class Program
    {
        [STAThread]
        public static void Main(string[] args)
        {
            if(args.Any(x => x == "--stat"))
            {
                Statisztika statistics = new();
                statistics.Run();
                return;
            }
            App app = new();
            app.InitializeComponent();
            app.Run();
        }
    }
}
