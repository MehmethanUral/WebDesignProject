import { useEffect, useState } from 'react'
import { Link as RouterLink } from 'react-router-dom'
import { Alert, Autocomplete, Button, Grid, InputAdornment, Link, TextField } from '@mui/material'
import api from '../../api/client'

const EMPTY = { title: '', author: '', genre: '', price: '', stock: '', imageUrl: '', description: '' }

/** Admin paneli > Kitap Ekle sekmesi. */
export default function AddBookTab({ onAdded }) {
  const [form, setForm] = useState(EMPTY)
  const [genres, setGenres] = useState([])
  const [errors, setErrors] = useState({})
  const [message, setMessage] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    api.get('/books/genres').then((res) => setGenres(res.data)).catch(() => {})
  }, [])

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  const validate = () => {
    const e = {}
    if (!form.title.trim()) e.title = 'Kitap adı gerekli'
    if (!form.author.trim()) e.author = 'Yazar gerekli'
    if (!form.genre.trim()) e.genre = 'Tür gerekli'
    if (form.price === '' || Number(form.price) < 0) e.price = 'Geçerli bir fiyat girin'
    if (form.stock === '' || !Number.isInteger(Number(form.stock)) || Number(form.stock) < 0) {
      e.stock = 'Stok 0 veya daha büyük bir tam sayı olmalı'
    }
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage(null)
    if (!validate()) return
    setSubmitting(true)
    try {
      const res = await api.post('/books', {
        ...form,
        genre: form.genre.trim(),
        price: Number(form.price),
        stock: Number(form.stock),
        imageUrl: form.imageUrl.trim() || null,
      })
      setMessage({ type: 'success', text: `"${res.data.title}" eklendi.`, id: res.data.id })
      setForm(EMPTY)
      onAdded?.()
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Kitap eklenemedi.' })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <Grid container spacing={2}>
        {message && (
          <Grid size={12}>
            <Alert severity={message.type}>
              {message.text}{' '}
              {message.id && <Link component={RouterLink} to={`/books/${message.id}`}>Kitabı gör</Link>}
            </Alert>
          </Grid>
        )}
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField label="Kitap adı" required fullWidth value={form.title} onChange={update('title')}
            error={!!errors.title} helperText={errors.title} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField label="Yazar" required fullWidth value={form.author} onChange={update('author')}
            error={!!errors.author} helperText={errors.author} />
        </Grid>
        <Grid size={{ xs: 12, sm: 4 }}>
          <Autocomplete
            freeSolo
            options={genres}
            inputValue={form.genre}
            onInputChange={(_, value) => setForm((f) => ({ ...f, genre: value }))}
            renderInput={(params) => (
              <TextField {...params} label="Tür" required error={!!errors.genre}
                helperText={errors.genre || 'Listeden seç veya yeni tür yaz'} />
            )}
          />
        </Grid>
        <Grid size={{ xs: 6, sm: 4 }}>
          <TextField label="Fiyat" type="number" required fullWidth value={form.price} onChange={update('price')}
            error={!!errors.price} helperText={errors.price}
            slotProps={{ input: { startAdornment: <InputAdornment position="start">₺</InputAdornment> },
              htmlInput: { min: 0, step: '0.01' } }} />
        </Grid>
        <Grid size={{ xs: 6, sm: 4 }}>
          <TextField label="Stok" type="number" required fullWidth value={form.stock} onChange={update('stock')}
            error={!!errors.stock} helperText={errors.stock} slotProps={{ htmlInput: { min: 0, step: 1 } }} />
        </Grid>
        <Grid size={12}>
          <TextField label="Kapak görseli adresi (isteğe bağlı)" fullWidth value={form.imageUrl}
            onChange={update('imageUrl')} placeholder="https://..." />
        </Grid>
        <Grid size={12}>
          <TextField label="Açıklama" fullWidth multiline minRows={3} value={form.description}
            onChange={update('description')} slotProps={{ htmlInput: { maxLength: 2000 } }} />
        </Grid>
        <Grid size={12}>
          <Button type="submit" variant="contained" size="large" disabled={submitting}>
            {submitting ? 'Ekleniyor...' : 'Kitabı Ekle'}
          </Button>
        </Grid>
      </Grid>
    </form>
  )
}
