namespace StudentRegistration.API.DTOs;

public class StateResponseDTO
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
}

public class CityResponseDTO
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public int StateId { get; set; }
}
