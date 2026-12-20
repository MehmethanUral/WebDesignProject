import { useEffect, useState } from 'react'
import {
  Alert, Box, Chip, Container, Grid, InputAdornment, Skeleton, Stack, TextField, Typography,
} from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'
import api from '../api/client'
import BookCard from '../components/BookCard'
import BookCover from '../components/BookCover'
import RecommendationsSection from '../components/RecommendationsSection'
import usePageTitle from '../utils/usePageTitle'

/** Ana sayfa: kitap listesi, arama kutusu ve tür filtreleri. */
export default function BooksPage() {
  usePageTitle('')
  const [books, setBooks] = useState([])
  const [genres, setGenres] = useState([])
  const [search, setSearch] = useState('')
  const [genre, setGenre] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    api.get('/books/genres').then((res) => setGenres(res.data)).catch(() => {})
  }, [])

  // Arama kutusuna her harfte istek atmamak için 300 ms bekliyoruz.
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(true)
      api.get('/books', { params: { search: search || undefined, genre: genre || undefined } })
        .then((res) => { setBooks(res.data); setError('') })
        .catch(() => setError('Kitaplar yüklenemedi. Backend çalışıyor mu?'))
        .finally(() => setLoading(false))
    }, 300)
    return () => clearTimeout(timer)
  }, [search, genre])

  // Karşılama alanındaki raf için kapak görseli olan ilk 4 kitap
  const shelf = books.filter((b) => b.imageUrl).slice(0, 4)

  return (
    <Container sx={{ py: 4 }}>
      {/* Karşılama alanı: solda başlık, sağda (geniş ekranda) raf gibi dizilmiş kapaklar */}
      <Box
        sx={{
          mb: 4, p: { xs: 3, sm: 5 }, bgcolor: 'primary.main', color: '#fdfaf3',
          display: 'flex', alignItems: 'center', gap: 4, position: 'relative', overflow: 'hidden',
          borderBottom: '6px solid', borderColor: 'secondary.main',
        }}
      >
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography variant="overline" sx={{ letterSpacing: 3, opacity: 0.8 }}>Ayraç Kitapçı</Typography>
          <Typography variant="h3" component="h1"
            sx={{ fontWeight: 700, fontSize: { xs: '2rem', sm: '2.8rem' }, lineHeight: 1.15, mt: 1 }}>
            Okuyacağın bir sonraki<br /><Box component="em" sx={{ color: '#f1c9a5' }}>kitabı bul.</Box>
          </Typography>
          <Typography sx={{ mt: 2, opacity: 0.85, maxWidth: 480 }}>
            Roman, klasik, bilim kurgu ve daha fazlası. Okuma listeni tut, zevkine göre öneriler al.
          </Typography>
        </Box>
        <Box aria-hidden sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'flex-end', gap: 1.5, pr: 2 }}>
          {shelf.map((b, i) => (
            <Box key={b.id}
              sx={{
                width: 110, transform: `rotate(${[-4, 2, -1, 5].at(i)}deg)`, mb: i % 2 ? 2 : 0,
                boxShadow: '4px 4px 0 rgba(0,0,0,.25)', border: '3px solid #fdfaf3', overflow: 'hidden',
              }}>
              <BookCover book={b} height={160} compact />
            </Box>
          ))}
        </Box>
      </Box>

      {!search && !genre && <RecommendationsSection />}

      <TextField
        fullWidth
        placeholder="Kitap adı veya yazar ara"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        slotProps={{
          input: { startAdornment: <InputAdornment position="start"><SearchIcon /></InputAdornment> },
          htmlInput: { 'aria-label': 'Kitap ara' },
        }}
        sx={{ mb: 2, bgcolor: 'background.paper' }}
      />

      <Stack direction="row" spacing={1} useFlexGap sx={{ mb: 3, flexWrap: 'wrap' }}>
        <Chip label="Tümü" color={genre === '' ? 'primary' : 'default'}
          variant={genre === '' ? 'filled' : 'outlined'} onClick={() => setGenre('')} />
        {genres.map((g) => (
          <Chip key={g} label={g} color={genre === g ? 'primary' : 'default'}
            variant={genre === g ? 'filled' : 'outlined'} onClick={() => setGenre(g)} />
        ))}
      </Stack>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      <Grid container spacing={3}>
        {loading
          ? Array.from({ length: 8 }).map((_, i) => (
              <Grid key={i} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
                <Skeleton variant="rounded" height={330} />
              </Grid>
            ))
          : books.map((book) => (
              <Grid key={book.id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
                <BookCard book={book} />
              </Grid>
            ))}
      </Grid>

      {!loading && !error && books.length === 0 && (
        <Typography color="text.secondary" sx={{ mt: 4, textAlign: 'center' }}>
          Aramanıza uygun kitap bulunamadı.
        </Typography>
      )}
    </Container>
  )
}
