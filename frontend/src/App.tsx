import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import RegisterStudent from './pages/RegisterStudent';
import StudentList from './pages/StudentList';
import StudentDetails from './pages/StudentDetails';
import { 
  Box, Drawer, AppBar, Toolbar, Typography, List, ListItem, 
  ListItemButton, ListItemIcon, ListItemText, CssBaseline, ThemeProvider, createTheme 
} from '@mui/material';
import { PersonAdd as PersonAddIcon, People as PeopleIcon } from '@mui/icons-material';

const drawerWidth = 260;

// Creating a premium dark/light theme
const theme = createTheme({
  palette: {
    primary: {
      main: '#6366f1', // Indigo
    },
    secondary: {
      main: '#ec4899', // Pink
    },
    background: {
      default: '#f8fafc',
      paper: '#ffffff',
    },
  },
  typography: {
    fontFamily: '"Inter", "Segoe UI", Roboto, sans-serif',
    h4: {
      fontWeight: 700,
    },
    h5: {
      fontWeight: 600,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: 8,
          fontWeight: 600,
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 12,
        },
      },
    },
  },
});

function NavigationContent() {
  const location = useLocation();

  const navItems = [
    { text: 'Register Student', icon: <PersonAddIcon />, path: '/' },
    { text: 'Student List', icon: <PeopleIcon />, path: '/students' },
  ];

  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />
      <AppBar
        position="fixed"
        sx={{
          width: `calc(100% - ${drawerWidth}px)`,
          ml: `${drawerWidth}px`,
          backgroundColor: '#fff',
          color: '#0f172a',
          boxShadow: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
        }}
      >
        <Toolbar>
          <Typography variant="h6" noWrap component="div" sx={{ fontWeight: 600 }}>
            {location.pathname === '/' ? 'Registration Dashboard' : 'Student Management'}
          </Typography>
        </Toolbar>
      </AppBar>
      <Drawer
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: drawerWidth,
            boxSizing: 'border-box',
            backgroundColor: '#0f172a',
            color: '#f8fafc',
            borderRight: 'none',
          },
        }}
        variant="permanent"
        anchor="left"
      >
        <Box sx={{ p: 3 }}>
          <Typography variant="h5" sx={{ fontWeight: 800, color: '#fff', letterSpacing: '-0.5px' }}>
            EduPortal 🎓
          </Typography>
        </Box>
        <List sx={{ px: 2 }}>
          {navItems.map((item) => {
            const isActive = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path));
            return (
              <ListItem key={item.text} disablePadding sx={{ mb: 1 }}>
                <ListItemButton
                  component={Link}
                  to={item.path}
                  sx={{
                    borderRadius: 2,
                    backgroundColor: isActive ? 'rgba(99, 102, 241, 0.15)' : 'transparent',
                    color: isActive ? '#818cf8' : '#cbd5e1',
                    '&:hover': {
                      backgroundColor: 'rgba(99, 102, 241, 0.25)',
                      color: '#fff',
                    },
                  }}
                >
                  <ListItemIcon sx={{ color: isActive ? '#818cf8' : '#94a3b8', minWidth: 40 }}>
                    {item.icon}
                  </ListItemIcon>
                  <ListItemText 
                    primary={<Typography sx={{ fontWeight: isActive ? 600 : 500, fontSize: '0.95rem' }}>{item.text}</Typography>} 
                  />
                </ListItemButton>
              </ListItem>
            );
          })}
        </List>
      </Drawer>
      <Box
        component="main"
        sx={{ flexGrow: 1, bgcolor: 'background.default', p: 4, minHeight: '100vh' }}
      >
        <Toolbar /> {/* Spacer for AppBar */}
        <Routes>
          <Route path="/" element={<RegisterStudent />} />
          <Route path="/students" element={<StudentList />} />
          <Route path="/students/:id" element={<StudentDetails />} />
        </Routes>
      </Box>
    </Box>
  );
}

function App() {
  return (
    <ThemeProvider theme={theme}>
      <BrowserRouter>
        <NavigationContent />
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
