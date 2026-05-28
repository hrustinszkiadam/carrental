using MySql.Data.MySqlClient;
using MySqlX.XDevAPI;
using System.Diagnostics;
using System.Windows;

namespace CarRental_desktop
{
    public class Database
    {
        public static readonly string ConnectionString = "server=localhost;uid=root;pwd=;database=carrental";

        public static List<Car> FindAllCars()
        {
            List<Car> carList = [];
            try
            {
                MySqlConnection conn = new(ConnectionString);
                conn.Open();

                MySqlCommand cmd = new()
                {
                    Connection = conn,
                    CommandText = @"SELECT * FROM cars"
                };

                using var reader = cmd.ExecuteReader();
                {
                    while (reader.Read())
                    {
                        carList.Add(
                            new Car(
                                reader.GetInt32("id"),
                                reader.GetString("license_plate_number"),
                                reader.GetString("brand"),
                                reader.GetString("model"),
                                reader.GetInt32("daily_cost")

                            )
                        );
                    }
                }
                conn.Close();
            }
            catch (MySqlException ex)
            {
                throw new Exception(ex.Message);
            }
            return carList;
        }

        public static void DeleteCar(int id)
        {
            try
            {
                MySqlConnection conn = new(ConnectionString);
                conn.Open();

                MySqlCommand cmd = new()
                {
                    Connection = conn,
                    CommandText = @"
                        DELETE FROM rentals WHERE car_id = @id;
                        DELETE FROM cars WHERE id = @id;
                    "
                };
                cmd.Parameters.AddWithValue("@id", id);
                cmd.ExecuteNonQuery();
              
                conn.Close();
            }
            catch (MySqlException ex)
            {
                throw new Exception(ex.Message);
            }
        }
    }
}
