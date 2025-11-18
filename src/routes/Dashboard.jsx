import { AppBar, Box, Container, IconButton, Toolbar, Typography } from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import { Routes, Route } from 'react-router-dom'
import SideNav from '../components/SideNav'

function Overview() {
  return <Container sx={{ py: 3 }}><Typography variant="h6">Welcome to your dashboard.</Typography></Container>
}
function Bookings() {
  return <Container sx={{ py: 3 }}><Typography variant="h6">Bookings</Typography></Container>
}
function Docs() {
  return <Container sx={{ py: 3 }}><Typography variant="h6">Documents</Typography></Container>
}
function Settings() {
  return <Container sx={{ py: 3 }}><Typography variant="h6">Settings</Typography></Container>
}

export default function Dashboard() {
  const [open, setOpen] = React.useState(false)
  return (
    <Box sx={{ display: 'flex' }}>
      <AppBar position="fixed" color="inherit" elevation={0} sx={{ borderBottom: '1px solid #eaeef3' }}>
        <Toolbar>
          <IconButton onClick={() => setOpen(true)} sx={{ mr: 2, display: { md: 'none' } }}><MenuIcon /></IconButton>
          <Typography fontWeight={700}>KourtWiz</Typography>
        </Toolbar>
      </AppBar>

      <SideNav mobileOpen={open} onClose={() => setOpen(false)} />

      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        <Toolbar />
        <Routes>
          <Route index element={<Overview />} />
          <Route path="bookings" element={<Bookings />} />
          <Route path="docs" element={<Docs />} />
          <Route path="settings" element={<Settings />} />
        </Routes>
      </Box>
    </Box>
  )
}
