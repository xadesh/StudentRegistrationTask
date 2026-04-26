using Microsoft.AspNetCore.Mvc;
using StudentRegistration.API.DTOs;
using StudentRegistration.API.Repositories;

namespace StudentRegistration.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class StudentsController : ControllerBase
{
    private readonly IStudentRepository _repository;

    public StudentsController(IStudentRepository repository)
    {
        _repository = repository;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<StudentResponseDTO>>> GetAllStudents()
    {
        var students = await _repository.GetAllStudentsAsync();
        return Ok(students);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<StudentResponseDTO>> GetStudent(int id)
    {
        var student = await _repository.GetStudentByIdAsync(id);

        if (student == null)
        {
            return NotFound();
        }

        return Ok(student);
    }

    [HttpPost]
    public async Task<ActionResult<StudentResponseDTO>> CreateStudent(StudentCreateDTO studentDto)
    {
        var createdStudent = await _repository.CreateStudentAsync(studentDto);
        return CreatedAtAction(nameof(GetStudent), new { id = createdStudent.Id }, createdStudent);
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteStudent(int id)
    {
        var result = await _repository.DeleteStudentAsync(id);
        
        if (!result)
        {
            return NotFound();
        }

        return NoContent();
    }
}
