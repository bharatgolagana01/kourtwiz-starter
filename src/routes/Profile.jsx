import { Container, Typography } from '@mui/material'

export default function Profile() {
  return (
    <Container sx={{ py: 3 }}>
      <Typography variant="h6">Profile</Typography>
      <Typography variant="body2" sx={{ mt: 1 }}>
        This is the Profile page.
      </Typography>
    </Container>
  )
}
