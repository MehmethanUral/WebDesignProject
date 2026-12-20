import { useEffect, useState } from 'react'
import { Link as RouterLink, useLocation } from 'react-router-dom'
import {
  Accordion, AccordionDetails, AccordionSummary, Alert, Box, Button, Chip, CircularProgress, Container,
  Stack, Table, TableBody, TableCell, TableHead, TableRow, Typography,
} from '@mui/material'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import ReceiptLongOutlinedIcon from '@mui/icons-material/ReceiptLongOutlined'
import api from '../api/client'
import { formatDateTime, formatPrice } from '../utils/format'
import usePageTitle from '../utils/usePageTitle'

/** Satın alma geçmişi: kullanıcının geçmiş siparişleri, tarih ve ayrıntılarıyla. */
export default function OrdersPage() {
  usePageTitle('Siparişlerim')
  const location = useLocation()
  const newOrderId = location.state?.newOrderId
  const [orders, setOrders] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    api.get('/orders/my')
      .then((res) => setOrders(res.data))
      .catch(() => setError('Siparişler yüklenemedi.'))
  }, [])

  if (error) return <Container sx={{ py: 4 }}><Alert severity="error">{error}</Alert></Container>
  if (!orders) return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 8 }}><CircularProgress /></Box>

  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 700 }}>Siparişlerim</Typography>

      {newOrderId && (
        <Alert severity="success" sx={{ mb: 3 }}>
          Siparişin alındı! Sipariş numaran: #{newOrderId}
        </Alert>
      )}

      {orders.length === 0 ? (
        <Box sx={{ textAlign: 'center', py: 6 }}>
          <ReceiptLongOutlinedIcon sx={{ fontSize: 64, color: 'text.disabled' }} />
          <Typography variant="h6" sx={{ mt: 2 }}>Henüz siparişin yok</Typography>
          <Button variant="contained" component={RouterLink} to="/" sx={{ mt: 2 }}>Alışverişe başla</Button>
        </Box>
      ) : (
        orders.map((order) => (
          <Accordion key={order.id} defaultExpanded={order.id === newOrderId} disableGutters sx={{ mb: 1.5 }}>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={{ xs: 0.5, sm: 3 }}
                sx={{ alignItems: { sm: 'center' }, width: '100%', pr: 1 }}>
                <Typography sx={{ fontWeight: 600 }}>Sipariş #{order.id}</Typography>
                <Typography color="text.secondary">{formatDateTime(order.createdAt)}</Typography>
                <Typography color="text.secondary">{order.itemCount} kitap</Typography>
                <Box sx={{ flexGrow: 1 }} />
                <Chip label={order.status === 'COMPLETED' ? 'Tamamlandı' : 'İptal'} size="small"
                  color={order.status === 'COMPLETED' ? 'success' : 'default'} sx={{ width: 'fit-content' }} />
                <Typography color="primary" sx={{ fontWeight: 600 }}>{formatPrice(order.totalPrice)}</Typography>
              </Stack>
            </AccordionSummary>
            <AccordionDetails sx={{ overflowX: 'auto' }}>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Kitap</TableCell>
                    <TableCell align="right">Adet</TableCell>
                    <TableCell align="right">Birim Fiyat</TableCell>
                    <TableCell align="right">Tutar</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {order.items.map((item) => (
                    <TableRow key={item.bookId}>
                      <TableCell>
                        <RouterLink to={`/books/${item.bookId}`} style={{ color: 'inherit' }}>{item.title}</RouterLink>
                        <Typography variant="body2" color="text.secondary">{item.author}</Typography>
                      </TableCell>
                      <TableCell align="right">{item.quantity}</TableCell>
                      <TableCell align="right">{formatPrice(item.unitPrice)}</TableCell>
                      <TableCell align="right">{formatPrice(item.subtotal)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </AccordionDetails>
          </Accordion>
        ))
      )}
    </Container>
  )
}
