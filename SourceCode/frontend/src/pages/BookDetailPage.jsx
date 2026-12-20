import { useEffect, useState } from 'react'
import { Link as RouterLink, useParams } from 'react-router-dom'
import {
  Alert, Box, Breadcrumbs, Button, Chip, CircularProgress, Container, Divider, Grid, Link, Paper,
  Snackbar, Stack, Typography,
} from '@mui/material'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart'
import api from '../api/client'
import BookCover from '../components/BookCover'
import QuantitySelector from '../components/QuantitySelector'
import QuestionsSection from '../components/QuestionsSection'
import ReadingListButton from '../components/ReadingListButton'
import SimilarBooks from '../components/SimilarBooks'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../utils/format'
import usePageTitle from '../utils/usePageTitle'

/** Tek bir kitabın ayrıntıları, sepete ekleme ve soru-cevap bölümü. */
export default function BookDetailPage() {
  const { id } = useParams()
  const [book, setBook] = useState(null)
  const [error, setError] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)
  const { addItem, items } = useCart()
  usePageTitle(book?.title)

  useEffect(() => {
    setBook(null)
    setError('')
    setQuantity(1)
    api.get(`/books/${id}`)
      .then((res) => setBook(res.data))
      .catch((err) => setError(err.response?.status === 404 ? 'Kitap bulunamadı.' : 'Kitap yüklenemedi.'))
  }, [id])

  if (error) {
    return (
      <Container sx={{ py: 4 }}>
        <Alert severity="error" action={<Button component={RouterLink} to="/">Kitaplara dön</Button>}>
          {error}
        </Alert>
      </Container>
    )
  }
  if (!book) {
    return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 8 }}><CircularProgress /></Box>
  }

  const inCart = items.find((i) => i.id === book.id)?.quantity || 0
  const available = book.stock - inCart
  const outOfStock = book.stock === 0

  const handleAdd = () => {
    addItem(book, quantity)
    setAdded(true)
    setQuantity(1)
  }

  return (
    <Container sx={{ py: 4 }}>
      <Breadcrumbs sx={{ mb: 3 }}>
        <Link component={RouterLink} to="/" underline="hover" color="inherit">Kitaplar</Link>
        <Typography color="text.primary">{book.title}</Typography>
      </Breadcrumbs>

      <Grid container spacing={4}>
        <Grid size={{ xs: 12, sm: 5, md: 4 }}>
          <Paper variant="outlined" sx={{ overflow: 'hidden', maxWidth: 320, mx: 'auto' }}>
            <BookCover book={book} height={{ xs: 300, sm: 440 }} />
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, sm: 7, md: 8 }}>
          <Chip label={book.genre} size="small" sx={{ mb: 1 }} />
          <Typography variant="h4" component="h1" sx={{ fontWeight: 700 }}>{book.title}</Typography>
          <Typography variant="h6" color="text.secondary" gutterBottom>{book.author}</Typography>

          <Typography variant="h4" color="secondary" sx={{ my: 2 }}>{formatPrice(book.price)}</Typography>

          <Stack direction="row" spacing={2} useFlexGap sx={{ alignItems: 'center', mb: 1, flexWrap: 'wrap' }}>
            {available > 0 && <QuantitySelector value={quantity} max={available} onChange={setQuantity} />}
            <Button variant="contained" size="large" startIcon={<ShoppingCartIcon />}
              disabled={available <= 0} onClick={handleAdd}>
              Sepete Ekle
            </Button>
            <ReadingListButton bookId={book.id} />
          </Stack>
          <Typography variant="body2" color={outOfStock ? 'error' : 'text.secondary'}>
            {outOfStock ? 'Stokta yok' : `Stokta ${book.stock} adet`}
            {inCart > 0 && ` · Sepetinde ${inCart} adet var`}
          </Typography>

          <Divider sx={{ my: 3 }} />
          <Typography variant="h6" component="h2" gutterBottom>Kitap Hakkında</Typography>
          <Typography sx={{ whiteSpace: 'pre-line' }}>
            {book.description || 'Bu kitap için açıklama eklenmemiş.'}
          </Typography>
        </Grid>
      </Grid>

      <QuestionsSection bookId={book.id} />

      <SimilarBooks bookId={book.id} />

      <Snackbar open={added} autoHideDuration={3000} onClose={() => setAdded(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
        <Alert severity="success" variant="filled" onClose={() => setAdded(false)}
          action={<Button color="inherit" size="small" component={RouterLink} to="/cart">Sepete git</Button>}>
          Sepete eklendi
        </Alert>
      </Snackbar>
    </Container>
  )
}
