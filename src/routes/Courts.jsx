import { Container, Typography } from '@mui/material'

export default function Courts() {
  return (
    <Container sx={{ py: 3 }}>
      <Typography variant="h6">Courts</Typography>
      <Typography variant="body2" sx={{ mt: 1 }}>
        This is the Courts page.
      </Typography>
    </Container>
  )
}
