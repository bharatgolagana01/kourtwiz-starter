import { Container, Typography } from '@mui/material'

export default function Coach() {
  return (
    <Container sx={{ py: 3 }}>
      <Typography variant="h6">Coach</Typography>
      <Typography variant="body2" sx={{ mt: 1 }}>
        This is the Coach page.
      </Typography>
    </Container>
  )
}
