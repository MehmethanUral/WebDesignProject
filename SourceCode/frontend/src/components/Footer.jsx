import { Box, Container, Typography } from '@mui/material'

/** Sayfa altı: her sayfada aynı, sade bilgi satırı. */
export default function Footer() {
  return (
    <Box component="footer" sx={{ mt: 'auto', py: 3, bgcolor: '#2b2118', color: '#e9dfcc' }}>
      <Container sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, justifyContent: 'space-between' }}>
        <Typography variant="body2"><Box component="span" sx={{ fontFamily: 'Georgia, serif', fontStyle: 'italic', fontSize: 16 }}>Ayraç</Box> · Web Tasarımı ve Programlama Final Projesi</Typography>
        <Typography variant="body2">React · Material UI · Spring Boot · PostgreSQL</Typography>
      </Container>
    </Box>
  )
}
