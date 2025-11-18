import { Box, Button, Container, Grid, Paper, TextField, Typography } from '@mui/material'
import Navbar from '../components/Navbar'

export default function Signup() {
  return (
    <Box>
      <Navbar />
      <Container maxWidth="md" className='signup--main-container' sx={{ my: 6 }} style={{background: 'linear-gradient(rgba(245, 245, 247, 1), rgba(225, 228, 243, 1))',
          padding: '2rem 0px',display:'flex', justifyContent:'center',alignItems:'center',
    height: 'calc(100vh - 65px)'}}>
        <Paper elevation={0} sx={{ p: { xs: 2, md: 4 }, border: '1px solid #e5e8eb' , maxWidth:'635px', borderRadius:'70px'}}>
          <Typography variant="h5" fontWeight={700} sx={{ mb: 2 }}>KourtWiz Club Signup</Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}><TextField fullWidth label="Club Name" placeholder="Enter club name" /></Grid>
            <Grid item xs={12} md={6}><TextField fullWidth label="Name" placeholder="Exp. Avi Jain" /></Grid>
            <Grid item xs={12} md={6}><TextField fullWidth label="Phone number" placeholder="+91 98998 39198" /></Grid>
            <Grid item xs={12} md={6}><TextField fullWidth label="Email" placeholder="Enter your email" /></Grid>
            <Grid item xs={12} md={6}><TextField type="password" fullWidth label="Password" /></Grid>
            <Grid item xs={12} md={6}><TextField type="password" fullWidth label="Confirm Password" /></Grid>
            <Grid item xs={12}><TextField fullWidth label="Address" placeholder="Delhi, India" /></Grid>
            <Grid item xs={12} md={4}><TextField fullWidth label="Zipcode" placeholder="110001" /></Grid>
            <Grid item xs={12} md={4}><TextField fullWidth label="State" placeholder="Delhi" /></Grid>
            <Grid item xs={12} md={4}><TextField fullWidth label="City" placeholder="Delhi" /></Grid>
            <Grid item xs={12} md={6}><TextField fullWidth label="Hours of operation" placeholder="Select meet hours" /></Grid>
            <Grid item xs={12} md={6}><TextField fullWidth label="Payment" placeholder="Pay" /></Grid>
          </Grid>
          <Button variant="contained" size="large" sx={{ mt: 3 }}>Join as Club</Button>
          <Typography variant="caption" display="block" sx={{ mt: 2 }}>
            By continuing you agree to our privacy policy and terms of use
          </Typography>
        </Paper>
      </Container>
    </Box>
  )
}
