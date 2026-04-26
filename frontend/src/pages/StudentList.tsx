import { useEffect, useState } from 'react';
import { type StudentResponse, apiService } from '../apiService';
import { 
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, 
  Paper, Typography, Box, Chip, Button 
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { 
  PeopleAltOutlined as PeopleAltOutlinedIcon 
} from '@mui/icons-material';

const StudentList = () => {
  const [students, setStudents] = useState<StudentResponse[]>([]);
  const navigate = useNavigate();

  const fetchStudents = async () => {
    const data = await apiService.getStudents();
    setStudents(data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleDelete = async (id: number) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      await apiService.deleteStudent(id);
      fetchStudents();
    }
  };

  return (
    <Box sx={{ maxWidth: 1000, mx: 'auto', mt: 4 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
        <Box sx={{ backgroundColor: 'rgba(236, 72, 153, 0.1)', p: 1.5, borderRadius: 2, mr: 2 }}>
          <PeopleAltOutlinedIcon sx={{ color: '#ec4899', fontSize: 32 }} />
        </Box>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 700, color: '#0f172a' }}>
            Student List
          </Typography>
          <Typography variant="body1" sx={{ color: '#64748b', mt: 0.5 }}>
            Manage and view enrolled student records.
          </Typography>
        </Box>
      </Box>

      <TableContainer 
        component={Paper} 
        elevation={0}
        sx={{ 
          borderRadius: 3, 
          border: '1px solid #e2e8f0',
          boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
          overflow: 'hidden'
        }}
      >
        <Table sx={{ minWidth: 650 }}>
          <TableHead sx={{ backgroundColor: '#f8fafc' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 600, color: '#475569', py: 2 }}>Name</TableCell>
              <TableCell sx={{ fontWeight: 600, color: '#475569', py: 2 }}>Email</TableCell>
              <TableCell sx={{ fontWeight: 600, color: '#475569', py: 2 }}>Location</TableCell>
              <TableCell align="right" sx={{ fontWeight: 600, color: '#475569', py: 2 }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {students.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} align="center" sx={{ py: 6, color: '#94a3b8' }}>
                  <Typography variant="body1">No students found.</Typography>
                </TableCell>
              </TableRow>
            ) : (
              students.map((student) => (
                <TableRow 
                  key={student.id}
                  sx={{ 
                    cursor: 'pointer',
                    '&:last-child td, &:last-child th': { border: 0 },
                    '&:hover': { backgroundColor: '#fdf8ff' },
                    transition: 'background-color 0.2s ease'
                  }}
                  onClick={() => navigate(`/students/${student.id}`)}
                >
                  <TableCell sx={{ fontWeight: 500, color: '#1e293b' }}>{student.name}</TableCell>
                  <TableCell sx={{ color: '#64748b' }}>{student.email}</TableCell>
                  <TableCell>
                    <Chip 
                      label={`${student.cityName}, ${student.stateName}`} 
                      size="small" 
                      sx={{ 
                        backgroundColor: '#f1f5f9', 
                        color: '#475569', 
                        fontWeight: 500,
                        borderRadius: 1.5 
                      }} 
                    />
                  </TableCell>
                  <TableCell align="right">
                    <Button 
                      variant="contained" 
                      color="primary" 
                      size="small" 
                      onClick={(e) => { e.stopPropagation(); navigate(`/students/${student.id}`); }}
                      sx={{ mr: 1, textTransform: 'uppercase', boxShadow: 1 }}
                    >
                      View Details
                    </Button>
                    <Button 
                      variant="contained" 
                      color="error" 
                      size="small" 
                      onClick={(e) => { e.stopPropagation(); handleDelete(student.id); }}
                      sx={{ textTransform: 'uppercase', boxShadow: 1 }}
                    >
                      Delete
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default StudentList;
