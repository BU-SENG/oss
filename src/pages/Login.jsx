import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import Box from '@mui/material/Box'
import TextField from '@mui/material/TextField'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import Paper from '@mui/material/Paper'
import { useDonation } from '../context/DonationContext' 
import API_BASE_URL from '../config/Apibaseurl'

export default function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [status, setStatus] = useState('')

  const nav = useNavigate()
  const { login } = useDonation()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setStatus('')

    try {
      setStatus('Logging in...')

      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: username.trim(),
          password: password.trim(),
        }),
      })

      const data = await response.json()
      console.log('Response status:', response.status)
      console.log('Response data:', data)

      if (response.ok && data.token) {
        setStatus('Login successful! Redirecting...')
        login(data.token)                    
        nav('/admin', { replace: true })
      } else {
        setError(data.message || 'Invalid username or password')
        setStatus('')
      }
    } catch (err) {
      console.error('Login error:', err)
      setError('Cannot reach backend')
      setStatus('')
    }
  }

  return (
    <Box display="flex" justifyContent="center" alignItems="center" minHeight="70vh">
      <Paper elevation={4} sx={{ p: { xs: 3, sm: 5 }, maxWidth: 420, width: '100%' }}>
        <Typography variant="h5" align="center" fontWeight={700} gutterBottom>
          Admin Login
        </Typography>

        <Box component="form" onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            margin="normal"
            required
            autoFocus
          />
          <TextField
            fullWidth
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            margin="normal"
            required
          />

          {error && (
            <Typography color="error" sx={{ mt: 2 }}>
              {error}
            </Typography>
          )}
          {status && (
            <Typography sx={{ mt: 2, fontWeight: 500 }}>
              {status}
            </Typography>
          )}

          <Button
            fullWidth
            variant="contained"
            type="submit"
            size="large"
            sx={{ mt: 3, py: 1.4, fontWeight: 600 }}
          >
            Login
          </Button>

          <Typography variant="body2" align="center" sx={{ mt: 3 }}>
            Don't have an account?{' '}
            <Link to="/register" style={{ color: '#1976d2', textDecoration: 'none' }}>
              Create Account
            </Link>
          </Typography>

          <Typography variant="caption" display="block" align="center" sx={{ mt: 2, color: 'text.secondary' }}>
            Hint: username <b>basit</b> • password <b>basit12</b>
          </Typography>
        </Box>
      </Paper>
    </Box>
  )
}