import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { type StudentResponse, apiService } from '../apiService';
import { Typography, Box, Paper, Button, Divider } from '@mui/material';

const StudentDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [student, setStudent] = useState<StudentResponse | null>(null);

  useEffect(() => {
    const fetchStudent = async () => {
      if (id) {
        const data = await apiService.getStudent(parseInt(id));
        setStudent(data);
      }
    };
    fetchStudent();
  }, [id]);

  const handlePrint = () => {
    window.print();
  };

  if (!student) return <Typography>Loading...</Typography>;

  return (
    <Box>
      <Box sx={{ '@media print': { display: 'none' }, mb: 2 }}>
        <Button variant="outlined" onClick={() => navigate('/students')} sx={{ mr: 2 }}>Back to List</Button>
        <Button variant="contained" onClick={handlePrint}>Print Details</Button>
      </Box>

      {/* The Printable Section */}
      <Paper elevation={3} sx={{ p: 4, maxWidth: 600, mx: 'auto', '@media print': { boxShadow: 'none', p: 0, m: 0, width: '100%' } }} className="printable-section">
        <Typography variant="h4" gutterBottom>Student Details</Typography>
        <Divider sx={{ mb: 3 }} />
        
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Typography variant="subtitle1" color="textSecondary" sx={{ width: '100px' }}>Name:</Typography>
            <Typography variant="body1" sx={{ flexGrow: 1 }}>{student.name}</Typography>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Typography variant="subtitle1" color="textSecondary" sx={{ width: '100px' }}>Email:</Typography>
            <Typography variant="body1" sx={{ flexGrow: 1 }}>{student.email}</Typography>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Typography variant="subtitle1" color="textSecondary" sx={{ width: '100px' }}>Phone:</Typography>
            <Typography variant="body1" sx={{ flexGrow: 1 }}>{student.phone}</Typography>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Typography variant="subtitle1" color="textSecondary" sx={{ width: '100px' }}>Address:</Typography>
            <Typography variant="body1" sx={{ flexGrow: 1 }}>{student.address}</Typography>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Typography variant="subtitle1" color="textSecondary" sx={{ width: '100px' }}>State:</Typography>
            <Typography variant="body1" sx={{ flexGrow: 1 }}>{student.stateName}</Typography>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Typography variant="subtitle1" color="textSecondary" sx={{ width: '100px' }}>City:</Typography>
            <Typography variant="body1" sx={{ flexGrow: 1 }}>{student.cityName}</Typography>
          </Box>
        </Box>
      </Paper>
      
      {/* Hide the AppBar from printing by adding global styles */}
      <style>
        {`
          @page {
            margin: 0;
          }
          @media print {
            body * {
              visibility: hidden;
            }
            .printable-section, .printable-section * {
              visibility: visible;
            }
            .printable-section {
              position: absolute;
              left: 0;
              top: 0;
              width: 100% !important;
              padding: 2cm !important;
              box-sizing: border-box;
            }
          }
        `}
      </style>
    </Box>
  );
};

export default StudentDetails;
