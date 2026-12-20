import { useEffect, useState } from 'react'
import { Box, Grid, Typography } from '@mui/material'
import api from '../api/client'
import BookCard from './BookCard'

/** Kitap detay sayfasının altında: aynı yazarın veya aynı türün diğer kitapları. */
export default function SimilarBooks({ bookId }) {
  const [books, setBooks] = useState([])

  useEffect(() => {
    api.get(`/books/${bookId}/similar`).then((res) => setBooks(res.data)).catch(() => setBooks([]))
  }, [bookId])

  if (books.length === 0) return null

  return (
    <Box component="section" sx={{ mt: 6 }}>
      <Typography variant="h5" component="h2" gutterBottom sx={{ fontWeight: 700 }}>
        Bunları da sevebilirsin
      </Typography>
      <Grid container spacing={2}>
        {books.map((book) => (
          <Grid key={book.id} size={{ xs: 12, sm: 6, md: 3 }}>
            <BookCard book={book} />
          </Grid>
        ))}
      </Grid>
    </Box>
  )
}
