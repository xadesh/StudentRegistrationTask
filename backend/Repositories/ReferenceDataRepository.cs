using Microsoft.EntityFrameworkCore;
using StudentRegistration.API.Data;
using StudentRegistration.API.DTOs;

namespace StudentRegistration.API.Repositories;

public class ReferenceDataRepository : IReferenceDataRepository
{
    private readonly AppDbContext _context;

    public ReferenceDataRepository(AppDbContext context)
    {
        _context = context;
    }

    public async Task<IEnumerable<StateResponseDTO>> GetStatesAsync()
    {
        return await _context.States
            .Select(s => new StateResponseDTO
            {
                Id = s.Id,
                Name = s.Name
            }).ToListAsync();
    }

    public async Task<IEnumerable<CityResponseDTO>> GetCitiesByStateIdAsync(int stateId)
    {
        return await _context.Cities
            .Where(c => c.StateId == stateId)
            .Select(c => new CityResponseDTO
            {
                Id = c.Id,
                Name = c.Name,
                StateId = c.StateId
            }).ToListAsync();
    }
}
