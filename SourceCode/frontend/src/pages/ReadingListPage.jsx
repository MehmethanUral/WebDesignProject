import { useEffect, useState } from 'react'
import { Link as RouterLink } from 'react-router-dom'
import {
  Alert, Box, Button, Card, CardActionArea, CircularProgress, Container, IconButton, MenuItem, Paper,
  Stack, Tab, Tabs, TextField, Tooltip, Typography,
} from '@mui/material'
import BookmarksOutlinedIcon from '@mui/icons-material/BookmarksOutlined'
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutlined'
import api from '../api/client'
import BookCover from '../components/BookCover'
import { READING_STATUSES } from '../utils/readingStatus'
import usePageTitle from '../utils/usePageTitle'

/** Okuma listem: Okuyacağım / Okuyorum / Okudum sekmeleri. */
export default function ReadingListPage() {
  usePageTitle('Okuma Listem')
  const [items, setItems] = useState(null)
  const [tab, setTab] = useState('WANT_TO_READ')
  const [error, setError] = useState('')

  useEffect(() => {
    api.get('/reading-list')
      .then((res) => setItems(res.data))
      .catch(() => setError('Okuma listesi yüklenemedi.'))
  }, [])

  const changeStatus = async (bookId, status) => {
    try {
      const res = await api.put(`/reading-list/${bookId}`, { status })
      setItems((prev) => prev.map((i) => (i.book.id === bookId ? res.data : i)))
    } catch {
      setError('Durum değiştirilemedi.')
    }
  }

  const remove = async (bookId) => {
    try {
      await api.delete(`/reading-list/${bookId}`)
      setItems((prev) => prev.filter((i) => i.book.id !== bookId))
    } catch {
      setError('Kitap listeden çıkarılamadı.')
    }
  }

  if (!items && !error) {
    return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 8 }}><CircularProgress /></Box>
  }

  const list = (items || []).filter((i) => i.status === tab)

  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h4" component="h1" sx={{ fontWeight: 700 }}>Okuma Listem</Typography>
      <Typography color="text.secondary" sx={{ mb: 2 }}>
        Okuyacağın, okuduğun ve bitirdiğin kitapları takip et. Önerilerin de bu listeye göre şekillenir.
      </Typography>

      {error && <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError('')}>{error}</Alert>}

      <Tabs value={tab} onChange={(_, v) => setTab(v)} variant="scrollable" allowScrollButtonsMobile
        sx={{ mb: 3, borderBottom: 1, borderColor: 'divider' }}>
        {READING_STATUSES.map((s) => (
          <Tab key={s.value} value={s.value}
            label={`${s.label} (${(items || []).filter((i) => i.status === s.value).length})`} />
        ))}
      </Tabs>

      {list.length === 0 ? (
        <Box sx={{ textAlign: 'center', py: 6 }}>
          <BookmarksOutlinedIcon sx={{ fontSize: 64, color: 'text.disabled' }} />
          <Typography variant="h6" sx={{ mt: 2 }}>Bu listede henüz kitap yok</Typography>
          <Typography color="text.secondary">Bir kitabın sayfasından “Okuma listeme ekle” ile ekleyebilirsin.</Typography>
          <Button variant="contained" component={RouterLink} to="/" sx={{ mt: 2 }}>Kitaplara göz at</Button>
        </Box>
      ) : (
        <Stack spacing={2}>
          {list.map(({ book, status }) => (
            <Paper key={book.id} variant="outlined" sx={{ display: 'flex', overflow: 'hidden' }}>
              <Card elevation={0} sx={{ width: 90, flexShrink: 0, borderRadius: 0 }}>
                <CardActionArea component={RouterLink} to={`/books/${book.id}`} aria-label={book.title}>
                  <BookCover book={book} height={130} compact />
                </CardActionArea>
              </Card>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}
                sx={{ p: 2, flexGrow: 1, alignItems: { sm: 'center' }, minWidth: 0 }}>
                <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                  <Typography component={RouterLink} to={`/books/${book.id}`} variant="subtitle1"
                    sx={{ fontWeight: 600, color: 'text.primary', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
                    {book.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">{book.author} · {book.genre}</Typography>
                </Box>
                <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                  <TextField select size="small" label="Durum" value={status}
                    onChange={(e) => changeStatus(book.id, e.target.value)} sx={{ minWidth: 150 }}>
                    {READING_STATUSES.map((s) => <MenuItem key={s.value} value={s.value}>{s.label}</MenuItem>)}
                  </TextField>
                  <Tooltip title="Listeden çıkar">
                    <IconButton aria-label="Listeden çıkar" onClick={() => remove(book.id)}>
                      <DeleteOutlineIcon />
                    </IconButton>
                  </Tooltip>
                </Stack>
              </Stack>
            </Paper>
          ))}
        </Stack>
      )}
    </Container>
  )
}
