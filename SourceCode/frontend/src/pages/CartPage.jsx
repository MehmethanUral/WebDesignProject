import { useState } from 'react'
import { Link as RouterLink, useNavigate } from 'react-router-dom'
import {
  Alert, Box, Button, Container, Divider, Grid, IconButton, Paper, Stack, Typography,
} from '@mui/material'
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined'
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined'
import api from '../api/client'
import BookCover from '../components/BookCover'
import QuantitySelector from '../components/QuantitySelector'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../utils/format'
import usePageTitle from '../utils/usePageTitle'

export default function CartPage() {
  usePageTitle('Sepetim')
  const { items, total, count, updateQuantity, removeItem, clear } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleCheckout = async () => {
    if (!user) {
      navigate('/login', { state: { from: '/cart' } })
      return
    }
    setError('')
    setSubmitting(true)
    try {
      const payload = { items: items.map((i) => ({ bookId: i.id, quantity: i.quantity })) }
      const res = await api.post('/orders', payload)
      clear()
      navigate('/orders', { state: { newOrderId: res.data.id } })
    } catch (err) {
      setError(err.response?.data?.message || 'Sipariş oluşturulamadı, tekrar deneyin.')
    } finally {
      setSubmitting(false)
    }
  }

  if (items.length === 0) {
    return (
      <Container sx={{ py: 8, textAlign: 'center' }}>
        <ShoppingCartOutlinedIcon sx={{ fontSize: 64, color: 'text.disabled' }} />
        <Typography variant="h5" component="h1" sx={{ mt: 2 }}>Sepetin boş</Typography>
        <Typography color="text.secondary" sx={{ mb: 3 }}>Beğendiğin kitapları sepete ekleyebilirsin.</Typography>
        <Button variant="contained" component={RouterLink} to="/">Kitaplara göz at</Button>
      </Container>
    )
  }

  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 700 }}>Sepetim</Typography>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 8 }}>
          <Paper>
            {items.map((item, index) => (
              <Box key={item.id}>
                {index > 0 && <Divider />}
                <Stack direction="row" spacing={2} sx={{ alignItems: 'center', p: 2 }}>
                  <Box component={RouterLink} to={`/books/${item.id}`}
                    sx={{ width: 64, flexShrink: 0, borderRadius: 1, overflow: 'hidden' }}>
                    <BookCover book={item} height={90} compact />
                  </Box>
                  <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                    <Typography noWrap sx={{ fontWeight: 600 }}>{item.title}</Typography>
                    <Typography variant="body2" color="text.secondary" noWrap>{item.author}</Typography>
                    <Typography variant="body2" sx={{ mt: 0.5 }}>{formatPrice(item.price)}</Typography>
                  </Box>
                  <Stack spacing={1} sx={{ alignItems: 'flex-end' }}>
                    <QuantitySelector size="small" value={item.quantity} max={item.stock}
                      onChange={(q) => updateQuantity(item.id, q)} />
                    <Stack direction="row" sx={{ alignItems: 'center' }}>
                      <Typography sx={{ fontWeight: 600 }}>{formatPrice(item.price * item.quantity)}</Typography>
                      <IconButton aria-label={`${item.title} sepetten çıkar`} onClick={() => removeItem(item.id)}>
                        <DeleteOutlinedIcon />
                      </IconButton>
                    </Stack>
                  </Stack>
                </Stack>
              </Box>
            ))}
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <Paper sx={{ p: 3, position: { md: 'sticky' }, top: { md: 88 } }}>
            <Typography variant="h6" component="h2" gutterBottom>Sipariş Özeti</Typography>
            <Stack direction="row" sx={{ justifyContent: 'space-between', mb: 1 }}>
              <Typography color="text.secondary">Ürünler ({count} adet)</Typography>
              <Typography>{formatPrice(total)}</Typography>
            </Stack>
            <Stack direction="row" sx={{ justifyContent: 'space-between', mb: 2 }}>
              <Typography color="text.secondary">Kargo</Typography>
              <Typography color="success.main">Ücretsiz</Typography>
            </Stack>
            <Divider sx={{ mb: 2 }} />
            <Stack direction="row" sx={{ justifyContent: 'space-between', mb: 3 }}>
              <Typography variant="h6">Toplam</Typography>
              <Typography variant="h6" color="primary">{formatPrice(total)}</Typography>
            </Stack>
            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
            <Button fullWidth variant="contained" size="large" onClick={handleCheckout} disabled={submitting}>
              {submitting ? 'Sipariş veriliyor...' : user ? 'Siparişi Tamamla' : 'Giriş yap ve tamamla'}
            </Button>
            <Typography variant="caption" color="text.secondary" component="p" sx={{ mt: 1.5 }}>
              Bu bir okul projesidir, gerçek ödeme alınmaz.
            </Typography>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  )
}
