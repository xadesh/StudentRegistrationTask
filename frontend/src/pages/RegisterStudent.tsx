import { useState, useEffect } from 'react';
import { type StateData, type CityData, type StudentCreate, apiService } from '../apiService';
import {
  TextField, Button, MenuItem, Typography, Box, Paper, Alert,
  InputAdornment, Divider
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import {
  PersonOutlined as PersonOutlineIcon,
  EmailOutlined as EmailOutlinedIcon,
  PhoneOutlined as PhoneOutlinedIcon,
  HomeOutlined as HomeOutlinedIcon,
  PublicOutlined as PublicOutlinedIcon,
  LocationCityOutlined as LocationCityOutlinedIcon,
  PersonAddAlt1 as PersonAddAlt1Icon
} from '@mui/icons-material';

const RegisterStudent = () => {
  const navigate = useNavigate();
  const [states, setStates] = useState<StateData[]>([]);
  const [cities, setCities] = useState<CityData[]>([]);
  const [formData, setFormData] = useState<StudentCreate>({
    name: '',
    email: '',
    phone: '',
    address: '',
    stateId: 0,
    cityId: 0
  });
  const [error, setError] = useState('');

  useEffect(() => {
    const loadStates = async () => {
      const data = await apiService.getStates();
      setStates(data);
    };
    loadStates();
  }, []);

  const handleStateChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const stateId = parseInt(e.target.value);
    setFormData({ ...formData, stateId, cityId: 0 });
    const data = await apiService.getCitiesByState(stateId);
    setCities(data);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone || !formData.stateId || !formData.cityId) {
      setError('Please fill all required fields');
      return;
    }

    try {
      await apiService.createStudent(formData);
      navigate('/students');
    } catch (err) {
      setError('Failed to create student');
    }
  };

  return (
    <Box sx={{ maxWidth: 800, mx: 'auto', mt: 4 }}>
      <Paper elevation={0} sx={{ p: { xs: 3, md: 5 }, borderRadius: 3, border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
          <Box sx={{ backgroundColor: 'rgba(99, 102, 241, 0.1)', p: 1.5, borderRadius: 2, mr: 2 }}>
            <PersonAddAlt1Icon sx={{ color: '#6366f1', fontSize: 32 }} />
          </Box>
          <Box>
            <Typography variant="h4" sx={{ fontWeight: 700, color: '#0f172a' }}>
              Student Registration
            </Typography>
            <Typography variant="body1" sx={{ color: '#64748b', mt: 0.5 }}>
              Enter student details to enroll them in the system.
            </Typography>
          </Box>
        </Box>

        <Divider sx={{ mb: 4 }} />

        {error && <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>{error}</Alert>}

        <form onSubmit={handleSubmit}>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 3 }}>
            {/* Personal Info */}
            <Box sx={{ gridColumn: '1 / -1' }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 600, color: '#334155', mb: 1 }}>Personal Information</Typography>
            </Box>
            <Box>
              <TextField
                fullWidth label="Full Name" name="name" value={formData.name} onChange={handleChange} required
                slotProps={{
                  input: {
                    startAdornment: <InputAdornment position="start"><PersonOutlineIcon sx={{ color: '#94a3b8' }} /></InputAdornment>,
                  }
                }}
              />
            </Box>
            <Box>
              <TextField
                fullWidth label="Email Address" type="email" name="email" value={formData.email} onChange={handleChange} required
                slotProps={{
                  input: {
                    startAdornment: <InputAdornment position="start"><EmailOutlinedIcon sx={{ color: '#94a3b8' }} /></InputAdornment>,
                  }
                }}
              />
            </Box>
            <Box>
              <TextField
                fullWidth label="Phone Number" name="phone" value={formData.phone} onChange={handleChange} required
                slotProps={{
                  input: {
                    startAdornment: <InputAdornment position="start"><PhoneOutlinedIcon sx={{ color: '#94a3b8' }} /></InputAdornment>,
                  }
                }}
              />
            </Box>

            {/* Address Info */}
            <Box sx={{ gridColumn: '1 / -1', mt: 2 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 600, color: '#334155', mb: 1 }}>Location Details</Typography>
            </Box>
            <Box sx={{ gridColumn: '1 / -1' }}>
              <TextField
                fullWidth label="Full Address" name="address" value={formData.address} onChange={handleChange} multiline rows={2}
                slotProps={{
                  input: {
                    startAdornment: <InputAdornment position="start" sx={{ alignSelf: 'flex-start', mt: 1.5 }}><HomeOutlinedIcon sx={{ color: '#94a3b8' }} /></InputAdornment>,
                  }
                }}
              />
            </Box>
            <Box>
              <TextField select fullWidth label="State/Province" name="stateId" value={formData.stateId || ''} onChange={handleStateChange} required
                slotProps={{
                  input: {
                    startAdornment: <InputAdornment position="start"><PublicOutlinedIcon sx={{ color: '#94a3b8' }} /></InputAdornment>,
                  }
                }}
              >
                {states.map(state => (
                  <MenuItem key={state.id} value={state.id}>{state.name}</MenuItem>
                ))}
              </TextField>
            </Box>
            <Box>
              <TextField select fullWidth label="City" name="cityId" value={formData.cityId || ''} onChange={handleChange} required disabled={!formData.stateId}
                slotProps={{
                  input: {
                    startAdornment: <InputAdornment position="start"><LocationCityOutlinedIcon sx={{ color: '#94a3b8' }} /></InputAdornment>,
                  }
                }}
              >
                {cities.map(city => (
                  <MenuItem key={city.id} value={city.id}>{city.name}</MenuItem>
                ))}
              </TextField>
            </Box>

            {/* Actions */}
            <Box sx={{ gridColumn: '1 / -1', mt: 2, display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
              {/* <Button 
                variant="outlined" 
                color="inherit" 
                onClick={() => setFormData({ name: '', email: '', phone: '', address: '', stateId: 0, cityId: 0 })}
                sx={{ px: 4, py: 1.5, borderColor: '#cbd5e1', color: '#64748b' }}
              >
                Clear
              </Button> */}
              <Button type="submit" variant="contained" color="primary" sx={{ px: 5, py: 1.5, boxShadow: '0 4px 14px 0 rgba(99, 102, 241, 0.39)' }}>
                Register
              </Button>
            </Box>
          </Box>
        </form>
      </Paper>
    </Box>
  );
};

export default RegisterStudent;
