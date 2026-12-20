import { Alert, Box, Button, Paper, Stack, Typography } from '@mui/material'

/** Giriş ve kayıt sayfalarının ortak kart görünümü. */
export default function AuthForm({ title, error, loading, submitText, onSubmit, children, footer }) {
  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', mt: { xs: 4, sm: 8 }, px: 2 }}>
      <Paper variant="outlined" sx={{ p: { xs: 3, sm: 4 }, width: '100%', maxWidth: 420, borderTop: '4px solid', borderTopColor: 'primary.main' }}>
        <Typography variant="h5" component="h1" gutterBottom sx={{ fontWeight: 600 }}>
          {title}
        </Typography>
        <Box component="form" onSubmit={onSubmit} noValidate>
          <Stack spacing={2} sx={{ mt: 2 }}>
            {error && <Alert severity="error">{error}</Alert>}
            {children}
            <Button type="submit" variant="contained" size="large" disabled={loading}>
              {loading ? 'Lütfen bekleyin...' : submitText}
            </Button>
          </Stack>
        </Box>
        <Box sx={{ mt: 3, textAlign: 'center' }}>{footer}</Box>
      </Paper>
    </Box>
  )
}

