import { Container, Grid, Link, Stack, Typography } from '@mui/material'

export default function Footer() {
  return (
    <footer className="footer">
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid item xs={12} md={5}>
            <Stack spacing={1}>
              <img src="/images/logo.svg" height="28" alt="logo" style={{ opacity: 0.9 }} />
              <Typography variant="body2" color="text.secondary">
                KourtWiz makes court & club booking seamless and smart. Schedule and play—anytime, anywhere.
              </Typography>
            </Stack>
          </Grid>
          <Grid item xs={6} md={2}>
            <Typography fontWeight={700} gutterBottom>Navigation</Typography>
            <Stack>
              <Link href="/">Home</Link>
              <Link href="/about" underline="none">About Us</Link>
              <Link href="/clubs" underline="none">Clubs</Link>
              <Link href="/pricing" underline="none">Pricing</Link>
            </Stack>
          </Grid>
          <Grid item xs={6} md={2}>
            <Typography fontWeight={700} gutterBottom>Licence</Typography>
            <Stack>
              <Link href="#" underline="none">Privacy Policy</Link>
            </Stack>
          </Grid>
          <Grid item xs={12} md={3}>
            <Typography fontWeight={700} gutterBottom>Contact</Typography>
            <Stack spacing={1}>
              <Typography variant="body2">+1 973-699-4697</Typography>
              <Typography variant="body2">support@kourtwiz.com</Typography>
            </Stack>
          </Grid>
        </Grid>
        <Typography variant="caption" display="block" sx={{ mt: 4, opacity: .7, textAlign: 'center' }}>
          Copyright © 2025 KourtWiz. All Rights Reserved.
        </Typography>
      </Container>
    </footer>
  )
}
