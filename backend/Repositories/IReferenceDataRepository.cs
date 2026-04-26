using StudentRegistration.API.DTOs;

namespace StudentRegistration.API.Repositories;

public interface IReferenceDataRepository
{
    Task<IEnumerable<StateResponseDTO>> GetStatesAsync();
    Task<IEnumerable<CityResponseDTO>> GetCitiesByStateIdAsync(int stateId);
}
