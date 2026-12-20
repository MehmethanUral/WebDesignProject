import { useState } from 'react'
import { Link as RouterLink, useNavigate } from 'react-router-dom'
import { Link, TextField, Typography } from '@mui/material'
import AuthForm from '../components/AuthForm'
import { authErrorMessage, useAuth } from '../context/AuthContext'
import usePageTitle from '../utils/usePageTitle'

export default function RegisterPage() {
  usePageTitle('Kayıt Ol')
  const { register } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (!form.name.trim()) return setError('Adınızı girin.')
    if (form.password !== form.confirm) return setError('Şifreler eşleşmiyor.')
    setLoading(true)
    try {
      await register(form.name.trim(), form.email, form.password)
      navigate('/', { replace: true })
    } catch (err) {
      setError(authErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthForm
      title="Kayıt Ol"
      error={error}
      loading={loading}
      submitText="Hesap Oluştur"
      onSubmit={handleSubmit}
      footer={
        <Typography variant="body2">
          Zaten hesabın var mı? <Link component={RouterLink} to="/login">Giriş yap</Link>
        </Typography>
      }
    >
      <TextField label="Ad Soyad" autoComplete="name" required fullWidth
        value={form.name} onChange={update('name')} />
      <TextField label="E-posta" type="email" autoComplete="email" required fullWidth
        value={form.email} onChange={update('email')} />
      <TextField label="Şifre" type="password" autoComplete="new-password" required fullWidth
        helperText="En az 6 karakter" value={form.password} onChange={update('password')} />
      <TextField label="Şifre (tekrar)" type="password" autoComplete="new-password" required fullWidth
        value={form.confirm} onChange={update('confirm')} />
    </AuthForm>
  )
}
