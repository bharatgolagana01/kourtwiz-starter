import { Container, Typography } from '@mui/material'

export default function Bookings() {
  return (
    <Container sx={{ py: 3 }}>
      <Typography variant="h6">Bookings</Typography>
      <Typography variant="body2" sx={{ mt: 1 }}>
        This is the Bookings page.
      </Typography>
    </Container>
  )
}
