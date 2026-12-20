import { useState } from 'react'
import { Box, Typography } from '@mui/material'

// Kitabın kapak görselini gösterir. Görsel yoksa veya yüklenemezse (ör. internet yok)
// türüne göre renkli bir kapak çizer.
// Görselsiz kitaplar için "bez ciltli kitap" görünümü: türe göre cilt rengi.
const GENRE_COLORS = {
  Roman: '#9a4a2c',
  Klasik: '#2f5d50',
  'Bilim Kurgu': '#2c3e5c',
  Tarih: '#8a6a2f',
  Fantastik: '#4e5f2e',
  Polisiye: '#5e1f24',
}
const DEFAULT_COLOR = '#5b4a3a'

export default function BookCover({ book, height = 220, compact = false }) {
  const [failedUrl, setFailedUrl] = useState(null)
  if (book.imageUrl && failedUrl !== book.imageUrl) {
    return (
      <Box sx={{ height, bgcolor: '#efe6d6', display: 'flex', justifyContent: 'center', alignItems: 'center', py: 1.5 }}>
        <Box component="img" src={book.imageUrl} alt={`${book.title} kapağı`} loading="lazy"
          onError={() => setFailedUrl(book.imageUrl)}
          sx={{ height: '100%', maxWidth: '100%', objectFit: 'contain', display: 'block', boxShadow: '3px 3px 0 rgba(43,33,24,.18)' }} />
      </Box>
    )
  }
  const color = GENRE_COLORS[book.genre] || DEFAULT_COLOR
  return (
    <Box
      role="img"
      aria-label={`${book.title} kapağı`}
      sx={{
        height,
        bgcolor: color,
        color: '#f6ecd9',
        position: 'relative',
        // Solda koyu bir sırt şeridi, içeride ince altın çerçeve
        boxShadow: 'inset 10px 0 0 rgba(0,0,0,.22)',
        '&::after': {
          content: '""', position: 'absolute', inset: compact ? '8px 8px 8px 16px' : '12px 12px 12px 22px',
          border: '1px solid rgba(232,200,140,.6)',
        },
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        pl: 3.5, pr: 2.5,
      }}
    >
      {!compact && (
        <>
          <Typography component="span"
            sx={{ fontFamily: 'Georgia, serif', fontSize: { xs: 16, sm: 20 }, lineHeight: 1.25, fontWeight: 700, overflowWrap: 'anywhere' }}>
            {book.title}
          </Typography>
          <Box sx={{ width: 32, height: '1px', bgcolor: 'rgba(232,200,140,.8)', my: 1.5 }} />
          <Typography component="span" variant="body2" sx={{ fontStyle: 'italic', opacity: 0.85 }}>
            {book.author}
          </Typography>
        </>
      )}
    </Box>
  )
}
