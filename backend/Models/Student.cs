namespace StudentRegistration.API.Models;

public class Student
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string Phone { get; set; } = string.Empty;
    public string Address { get; set; } = string.Empty;
    public int StateId { get; set; }
    public State State { get; set; } = null!;
    public int CityId { get; set; }
    public City City { get; set; } = null!;
}
