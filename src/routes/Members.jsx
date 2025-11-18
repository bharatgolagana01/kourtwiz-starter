import { Container, Typography } from '@mui/material'
import { UsersPage } from '../pages/Users/UsersPage'

export default function Members() {
  return (
    <Container sx={{ py: 3 }}>
      <Typography variant="h6">Members</Typography>
      <Typography variant="body2" sx={{ mt: 1 }}>
      <UsersPage />
      </Typography>
    </Container>
  )
}
