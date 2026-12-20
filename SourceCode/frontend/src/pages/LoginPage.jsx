import { useState } from 'react'
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom'
import { Link, TextField, Typography } from '@mui/material'
import AuthForm from '../components/AuthForm'
import { authErrorMessage, useAuth } from '../context/AuthContext'
import usePageTitle from '../utils/usePageTitle'

export default function LoginPage() {
  usePageTitle('Giriş Yap')
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await login(email, password)
      navigate(location.state?.from || '/', { replace: true })
    } catch (err) {
      setError(authErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthForm
      title="Giriş Yap"
      error={error}
      loading={loading}
      submitText="Giriş Yap"
      onSubmit={handleSubmit}
      footer={
        <Typography variant="body2">
          Hesabın yok mu? <Link component={RouterLink} to="/register">Kayıt ol</Link>
        </Typography>
      }
    >
      <TextField label="E-posta" type="email" autoComplete="email" required fullWidth
        value={email} onChange={(e) => setEmail(e.target.value)} />
      <TextField label="Şifre" type="password" autoComplete="current-password" required fullWidth
        value={password} onChange={(e) => setPassword(e.target.value)} />
    </AuthForm>
  )
}
