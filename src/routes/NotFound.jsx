import { Box, Button, Container, Typography } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'

export default function NotFound() {
  return (
    <Container sx={{ textAlign: 'center', pt: 10 }}>
      <Typography variant="h3" gutterBottom>404</Typography>
      <Typography color="text.secondary" gutterBottom>Page not found.</Typography>
      <Button variant="contained" component={RouterLink} to="/">Go Home</Button>
    </Container>
  )
}
