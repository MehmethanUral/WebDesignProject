import { useEffect, useState } from 'react'
import { Link as RouterLink } from 'react-router-dom'
import {
  Alert, Box, Button, Link, Paper, Stack, TextField, ToggleButton, ToggleButtonGroup, Typography,
} from '@mui/material'
import api from '../../api/client'
import { formatDateTime } from '../../utils/format'

/** Admin paneli > Sorular sekmesi: kullanıcı sorularını cevaplar. */
export default function QuestionsTab({ onAnswered }) {
  const [status, setStatus] = useState('pending')
  const [questions, setQuestions] = useState([])
  const [drafts, setDrafts] = useState({})
  const [error, setError] = useState('')

  useEffect(() => {
    api.get('/admin/questions', { params: { status } })
      .then((res) => { setQuestions(res.data); setError('') })
      .catch(() => setError('Sorular yüklenemedi.'))
  }, [status])

  const submit = async (q) => {
    const answer = (drafts[q.id] ?? '').trim()
    if (!answer) return
    try {
      const res = await api.put(`/admin/questions/${q.id}/answer`, { answer })
      setQuestions(status === 'pending'
        ? questions.filter((x) => x.id !== q.id)
        : questions.map((x) => (x.id === q.id ? res.data : x)))
      setDrafts((prev) => {
        const next = { ...prev }
        delete next[q.id]
        return next
      })
      onAnswered?.()
    } catch (err) {
      setError(err.response?.data?.message || 'Cevap kaydedilemedi.')
    }
  }

  return (
    <>
      <ToggleButtonGroup exclusive size="small" value={status} onChange={(_, v) => v && setStatus(v)} sx={{ mb: 2 }}>
        <ToggleButton value="pending">Cevap bekleyenler</ToggleButton>
        <ToggleButton value="all">Tümü</ToggleButton>
      </ToggleButtonGroup>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {questions.length === 0 && !error && (
        <Typography color="text.secondary">
          {status === 'pending' ? 'Cevap bekleyen soru yok. 🎉' : 'Henüz soru sorulmamış.'}
        </Typography>
      )}
      <Stack spacing={2}>
        {questions.map((q) => (
          <Paper key={q.id} variant="outlined" sx={{ p: 2 }}>
            <Typography variant="body2" color="text.secondary">
              <Link component={RouterLink} to={`/books/${q.bookId}`}>{q.bookTitle}</Link>
              {' · '}{q.askerName}{' · '}{formatDateTime(q.createdAt)}
            </Typography>
            <Typography sx={{ my: 1, whiteSpace: 'pre-line' }}>{q.text}</Typography>
            {q.answer && drafts[q.id] === undefined ? (
              <Box sx={{ pl: 2, borderLeft: 3, borderColor: 'primary.main' }}>
                <Typography sx={{ whiteSpace: 'pre-line' }}>{q.answer}</Typography>
                <Button size="small" onClick={() => setDrafts({ ...drafts, [q.id]: q.answer })}>Cevabı düzenle</Button>
              </Box>
            ) : (
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1} sx={{ alignItems: { sm: 'flex-start' } }}>
                <TextField size="small" fullWidth multiline placeholder="Cevabını yaz"
                  value={drafts[q.id] ?? ''} onChange={(e) => setDrafts({ ...drafts, [q.id]: e.target.value })}
                  slotProps={{ htmlInput: { maxLength: 2000, 'aria-label': `"${q.text}" sorusuna cevap` } }} />
                <Button variant="contained" disabled={!(drafts[q.id] ?? '').trim()} onClick={() => submit(q)}>
                  Cevapla
                </Button>
              </Stack>
            )}
          </Paper>
        ))}
      </Stack>
    </>
  )
}
