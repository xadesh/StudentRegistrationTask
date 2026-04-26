namespace StudentRegistration.API.Models;

public class City
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public int StateId { get; set; }
    public State State { get; set; } = null!;
    public ICollection<Student> Students { get; set; } = new List<Student>();
}
