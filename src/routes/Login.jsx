import { useState } from 'react'
import { Avatar, Box, Button, Container, Link, TextField, Typography, Paper } from '@mui/material'
import LockOutlinedIcon from '@mui/icons-material/LockOutlined'
import { useUser } from '../context/UserContext'
import { useNavigate, useLocation, Link as RouterLink } from 'react-router-dom'

export default function Login() {
  const [email, setEmail] = useState('admin@kourtwiz.com')
  const [password, setPassword] = useState('secret')
  const { login } = useUser()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from?.pathname || '/app'

  const handleSubmit = (e) => {
    e.preventDefault()
    // login({ token: 'demo-token', user: { id: '1', name: 'Kourt Admin', email } })
    // navigate(from, { replace: true })
  }

  return (
    <Container maxWidth="xs" sx={{ mt: 8, width:'600px' }}>
      <Paper elevation={0} sx={{ p: 4, borderRadius: 3, border: '1px solid #e5e8eb' }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <Avatar sx={{ m: 1, bgcolor: 'primary.main' }}><LockOutlinedIcon /></Avatar>
          <Typography component="h1" variant="h5">Sign in</Typography>
          <Box component="form" onSubmit={handleSubmit} sx={{ mt: 1, width: '100%' }}>
            <TextField margin="normal" required fullWidth label="Email Address" value={email} onChange={e=>setEmail(e.target.value)} />
            <TextField margin="normal" required fullWidth label="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
            <Button type="submit" fullWidth variant="contained" sx={{ mt: 2, mb: 2 }}>Sign In</Button>
            <Link component={RouterLink} to="/signup" variant="body2">{"Don't have an account? Sign Up"}</Link>
          </Box>
        </Box>
      </Paper>
    </Container>
  )
}
