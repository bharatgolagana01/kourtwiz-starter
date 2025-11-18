import { AppBar, Box, Button, Container, Toolbar } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'

export default function Navbar() {
  return (
    <AppBar position="sticky" color="inherit" elevation={0} sx={{ borderBottom: '1px solid #eaeef3' }}>
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ display: 'flex', gap: 2, py: 1 }}>
          <RouterLink to="/" className="logo">
            <img src="/images/logo.svg" alt="KourtWiz" height="28" />
          </RouterLink>
          <Box sx={{ flexGrow: 1 }} />
          <Button component={RouterLink} to="/" color="inherit">Home</Button>
          <Button component={RouterLink} to="/signup" color="inherit">Clubs</Button>
          {/* <Button component={RouterLink} to="/pricing" color="inherit" disabled>Pricing</Button>
          <Button component={RouterLink} to="/services" color="inherit" disabled>Services</Button> */}
          <Button variant="contained" component={RouterLink} to="/login">Login</Button>
        </Toolbar>
      </Container>
    </AppBar>
  )
}
