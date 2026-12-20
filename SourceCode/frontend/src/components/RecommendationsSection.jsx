import { useEffect, useState } from 'react'
import { Box, Grid, Paper, Typography } from '@mui/material'
import AutoAwesomeOutlinedIcon from '@mui/icons-material/AutoAwesomeOutlined'
import api from '../api/client'
import { useAuth } from '../context/AuthContext'
import BookCard from './BookCard'

/**
 * Ana sayfadaki "Sana Özel Öneriler" bölümü (sadece giriş yapan kullanıcıya).
 * Öneriler backend'de satın alma geçmişi ve okuma listesine göre hesaplanır.
 */
export default function RecommendationsSection() {
  const { user } = useAuth()
  const [items, setItems] = useState([])

  useEffect(() => {
    if (!user) {
      setItems([])
      return
    }
    api.get('/recommendations').then((res) => setItems(res.data)).catch(() => setItems([]))
  }, [user])

  if (!user || items.length === 0) return null

  return (
    <Paper variant="outlined" sx={{ p: { xs: 2, sm: 3 }, mb: 4, bgcolor: 'background.paper', border: '2px dashed', borderColor: 'secondary.main' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
        <AutoAwesomeOutlinedIcon color="secondary" />
        <Typography variant="h5" component="h2">Sana Özel Öneriler</Typography>
      </Box>
      <Typography color="text.secondary" sx={{ mb: 2 }}>
        Aldığın kitaplara ve okuma listene göre seçtik.
      </Typography>
      <Grid container spacing={2}>
        {items.map(({ book, reason }) => (
          <Grid key={book.id} size={{ xs: 6, md: 3 }}>
            <BookCard book={book} note={reason} />
          </Grid>
        ))}
      </Grid>
    </Paper>
  )
}
