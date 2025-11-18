import { Container, Typography } from '@mui/material'

export default function MembershipPlans() {
  return (
    <Container sx={{ py: 3 }}>
      <Typography variant="h6">Membership Plans</Typography>
      <Typography variant="body2" sx={{ mt: 1 }}>
        <MembershipPlans/>
      </Typography>
    </Container>
  )
}
