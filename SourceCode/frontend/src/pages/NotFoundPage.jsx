import { Button, Container, Typography } from '@mui/material'
import { Link } from 'react-router-dom'
import usePageTitle from '../utils/usePageTitle'

export default function NotFoundPage() {
  usePageTitle('Sayfa bulunamadı')
  return (
    <Container sx={{ py: 8, textAlign: 'center' }}>
      <Typography variant="h3" component="h1" gutterBottom>404</Typography>
      <Typography color="text.secondary" gutterBottom>Aradığınız sayfa bulunamadı.</Typography>
      <Button variant="contained" component={Link} to="/" sx={{ mt: 2 }}>Ana sayfaya dön</Button>
    </Container>
  )
}
