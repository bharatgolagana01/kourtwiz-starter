import { Container, Typography } from '@mui/material'

export default function Devices() {
  return (
    <Container sx={{ py: 3 }}>
      <Typography variant="h6">Devices</Typography>
      <Typography variant="body2" sx={{ mt: 1 }}>
        This is the Devices page.
      </Typography>
    </Container>
  )
}
