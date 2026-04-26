using Microsoft.AspNetCore.Mvc;
using StudentRegistration.API.DTOs;
using StudentRegistration.API.Repositories;

namespace StudentRegistration.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ReferenceDataController : ControllerBase
{
    private readonly IReferenceDataRepository _repository;

    public ReferenceDataController(IReferenceDataRepository repository)
    {
        _repository = repository;
    }

    [HttpGet("states")]
    public async Task<ActionResult<IEnumerable<StateResponseDTO>>> GetStates()
    {
        var states = await _repository.GetStatesAsync();
        return Ok(states);
    }

    [HttpGet("states/{stateId}/cities")]
    public async Task<ActionResult<IEnumerable<CityResponseDTO>>> GetCitiesByStateId(int stateId)
    {
        var cities = await _repository.GetCitiesByStateIdAsync(stateId);
        return Ok(cities);
    }
}
