using StudentRegistration.API.DTOs;

namespace StudentRegistration.API.Repositories;

public interface IStudentRepository
{
    Task<IEnumerable<StudentResponseDTO>> GetAllStudentsAsync();
    Task<StudentResponseDTO?> GetStudentByIdAsync(int id);
    Task<StudentResponseDTO> CreateStudentAsync(StudentCreateDTO studentCreate);
    Task<bool> DeleteStudentAsync(int id);
}
