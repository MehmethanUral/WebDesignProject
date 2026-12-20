import { useEffect, useState } from 'react'
import { Link as RouterLink } from 'react-router-dom'
import {
  Alert, Avatar, Box, Button, Link, Paper, Stack, TextField, Typography,
} from '@mui/material'
import api from '../api/client'
import { useAuth } from '../context/AuthContext'
import { formatDateTime } from '../utils/format'

/** Kitap detay sayfasındaki "Sorular ve Cevaplar" bölümü. */
export default function QuestionsSection({ bookId }) {
  const { user } = useAuth()
  const [questions, setQuestions] = useState([])
  const [text, setText] = useState('')
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    api.get(`/books/${bookId}/questions`).then((res) => setQuestions(res.data)).catch(() => {})
  }, [bookId])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSent(false)
    if (text.trim().length < 5) {
      setError('Soru en az 5 karakter olmalı.')
      return
    }
    setSubmitting(true)
    try {
      const res = await api.post(`/books/${bookId}/questions`, { text })
      setQuestions([res.data, ...questions])
      setText('')
      setSent(true)
    } catch (err) {
      setError(err.response?.data?.message || 'Soru gönderilemedi.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Box component="section" aria-labelledby="questions-title" sx={{ mt: 5 }}>
      <Typography id="questions-title" variant="h5" component="h2" gutterBottom sx={{ fontWeight: 600 }}>
        Sorular ve Cevaplar ({questions.length})
      </Typography>

      {user ? (
        <Paper component="form" onSubmit={handleSubmit} sx={{ p: 2, mb: 3 }}>
          <TextField
            label="Bu kitap hakkında soru sor"
            multiline
            minRows={2}
            fullWidth
            value={text}
            onChange={(e) => setText(e.target.value)}
            slotProps={{ htmlInput: { maxLength: 1000 } }}
            helperText={`${text.length}/1000`}
          />
          {error && <Alert severity="error" sx={{ mt: 1 }}>{error}</Alert>}
          {sent && <Alert severity="success" sx={{ mt: 1 }}>Sorun gönderildi. Cevaplandığında burada görünecek.</Alert>}
          <Button type="submit" variant="contained" disabled={submitting} sx={{ mt: 1 }}>
            {submitting ? 'Gönderiliyor...' : 'Soruyu Gönder'}
          </Button>
        </Paper>
      ) : (
        <Alert severity="info" sx={{ mb: 3 }}>
          Soru sormak için <Link component={RouterLink} to="/login">giriş yap</Link>.
        </Alert>
      )}

      {questions.length === 0 ? (
        <Typography color="text.secondary">Henüz soru sorulmamış. İlk soruyu sen sor!</Typography>
      ) : (
        <Stack spacing={2}>
          {questions.map((q) => (
            <Paper key={q.id} variant="outlined" sx={{ p: 2 }}>
              <Stack direction="row" spacing={1.5} sx={{ alignItems: 'flex-start' }}>
                <Avatar sx={{ width: 32, height: 32, fontSize: 14 }}>{q.askerName[0]?.toUpperCase()}</Avatar>
                <Box sx={{ flexGrow: 1 }}>
                  <Typography variant="body2" color="text.secondary">
                    {q.askerName} · {formatDateTime(q.createdAt)}
                  </Typography>
                  <Typography sx={{ mt: 0.5, whiteSpace: 'pre-line' }}>{q.text}</Typography>
                  {q.answer ? (
                    <Box sx={{ mt: 1.5, pl: 2, borderLeft: 3, borderColor: 'primary.main' }}>
                      <Typography variant="body2" color="primary" sx={{ fontWeight: 600 }}>Ayraç cevapladı</Typography>
                      <Typography sx={{ whiteSpace: 'pre-line' }}>{q.answer}</Typography>
                    </Box>
                  ) : (
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 1, fontStyle: 'italic' }}>
                      Cevap bekleniyor
                    </Typography>
                  )}
                </Box>
              </Stack>
            </Paper>
          ))}
        </Stack>
      )}
    </Box>
  )
}
