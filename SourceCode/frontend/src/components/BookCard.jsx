import { Card, CardActionArea, CardContent, Chip, Stack, Typography } from '@mui/material'
import { Link } from 'react-router-dom'
import BookCover from './BookCover'
import { formatPrice } from '../utils/format'

/** Kitap listesindeki tek bir kitap kartı. Tıklanınca detay sayfasına gider. */
export default function BookCard({ book, note }) {
  const outOfStock = book.stock === 0
  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardActionArea component={Link} to={`/books/${book.id}`}
        sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', alignItems: 'stretch' }}>
        <BookCover book={book} />
        <CardContent sx={{ flexGrow: 1 }}>
          <Typography variant="subtitle1" component="h3" noWrap title={book.title}
            sx={{ fontWeight: 700, fontFamily: 'Georgia, serif', fontSize: 17 }}>
            {book.title}
          </Typography>
          <Typography variant="body2" color="text.secondary" noWrap gutterBottom>
            {book.author}
          </Typography>
          <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between', mt: 1 }}>
            <Typography variant="h6" component="span" color="secondary" sx={{ fontWeight: 700 }}>
              {formatPrice(book.price)}
            </Typography>
            {outOfStock
              ? <Chip label="Tükendi" color="error" size="small" />
              : book.stock <= 5 && <Chip label={`Son ${book.stock}`} color="warning" size="small" />}
          </Stack>
          {note && (
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1, fontStyle: 'italic' }}>
              {note}
            </Typography>
          )}
        </CardContent>
      </CardActionArea>
    </Card>
  )
}
