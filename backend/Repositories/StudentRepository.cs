using Microsoft.EntityFrameworkCore;
using StudentRegistration.API.Data;
using StudentRegistration.API.DTOs;
using StudentRegistration.API.Models;

namespace StudentRegistration.API.Repositories;

public class StudentRepository : IStudentRepository
{
    private readonly AppDbContext _context;

    public StudentRepository(AppDbContext context)
    {
        _context = context;
    }

    public async Task<IEnumerable<StudentResponseDTO>> GetAllStudentsAsync()
    {
        return await _context.Students
            .Include(s => s.State)
            .Include(s => s.City)
            .Select(s => new StudentResponseDTO
            {
                Id = s.Id,
                Name = s.Name,
                Email = s.Email,
                Phone = s.Phone,
                Address = s.Address,
                StateId = s.StateId,
                StateName = s.State.Name,
                CityId = s.CityId,
                CityName = s.City.Name
            }).ToListAsync();
    }

    public async Task<StudentResponseDTO?> GetStudentByIdAsync(int id)
    {
        var student = await _context.Students
            .Include(s => s.State)
            .Include(s => s.City)
            .FirstOrDefaultAsync(s => s.Id == id);

        if (student == null) return null;

        return new StudentResponseDTO
        {
            Id = student.Id,
            Name = student.Name,
            Email = student.Email,
            Phone = student.Phone,
            Address = student.Address,
            StateId = student.StateId,
            StateName = student.State.Name,
            CityId = student.CityId,
            CityName = student.City.Name
        };
    }

    public async Task<StudentResponseDTO> CreateStudentAsync(StudentCreateDTO studentDto)
    {
        var student = new Student
        {
            Name = studentDto.Name,
            Email = studentDto.Email,
            Phone = studentDto.Phone,
            Address = studentDto.Address,
            StateId = studentDto.StateId,
            CityId = studentDto.CityId
        };
        
        _context.Students.Add(student);
        await _context.SaveChangesAsync();
        
        return await GetStudentByIdAsync(student.Id) ?? throw new Exception("Failed to retrieve created student.");
    }

    public async Task<bool> DeleteStudentAsync(int id)
    {
        var student = await _context.Students.FindAsync(id);
        if (student == null) return false;

        _context.Students.Remove(student);
        await _context.SaveChangesAsync();
        return true;
    }
}
