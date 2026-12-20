import { useEffect, useState } from 'react'
import {
  Alert, Button, Chip, InputAdornment, Snackbar, Table, TableBody, TableCell, TableContainer, TableHead,
  TableRow, TextField,
} from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'
import api from '../../api/client'
import { formatPrice } from '../../utils/format'

/** Admin paneli > Stok sekmesi: kitapların stok adedini günceller. */
export default function StockTab({ refreshKey }) {
  const [books, setBooks] = useState([])
  const [drafts, setDrafts] = useState({})
  const [filter, setFilter] = useState('')
  const [toast, setToast] = useState(null)

  useEffect(() => {
    api.get('/books').then((res) => setBooks(res.data)).catch(() => setToast({ type: 'error', text: 'Kitaplar yüklenemedi.' }))
  }, [refreshKey])

  const save = async (book) => {
    const value = Number(drafts[book.id])
    if (!Number.isInteger(value) || value < 0) {
      setToast({ type: 'error', text: 'Stok 0 veya daha büyük bir tam sayı olmalı.' })
      return
    }
    try {
      const res = await api.patch(`/books/${book.id}/stock`, { stock: value })
      setBooks(books.map((b) => (b.id === book.id ? res.data : b)))
      setDrafts((prev) => {
        const next = { ...prev }
        delete next[book.id]
        return next
      })
      setToast({ type: 'success', text: `"${book.title}" stoğu ${value} olarak güncellendi.` })
    } catch (err) {
      setToast({ type: 'error', text: err.response?.data?.message || 'Stok güncellenemedi.' })
    }
  }

  const q = filter.toLocaleLowerCase('tr')
  const visible = books.filter((b) =>
    b.title.toLocaleLowerCase('tr').includes(q) || b.author.toLocaleLowerCase('tr').includes(q))

  return (
    <>
      <TextField size="small" placeholder="Kitap veya yazar ara" value={filter} onChange={(e) => setFilter(e.target.value)}
        sx={{ mb: 2, width: { xs: '100%', sm: 320 } }}
        slotProps={{ input: { startAdornment: <InputAdornment position="start"><SearchIcon /></InputAdornment> },
          htmlInput: { 'aria-label': 'Stok listesinde ara' } }} />
      <TableContainer>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>Kitap</TableCell>
              <TableCell sx={{ display: { xs: 'none', sm: 'table-cell' } }}>Fiyat</TableCell>
              <TableCell>Durum</TableCell>
              <TableCell>Yeni stok</TableCell>
              <TableCell />
            </TableRow>
          </TableHead>
          <TableBody>
            {visible.map((b) => {
              const draft = drafts[b.id] ?? b.stock
              const changed = drafts[b.id] !== undefined && Number(drafts[b.id]) !== b.stock
              return (
                <TableRow key={b.id}>
                  <TableCell>
                    {b.title}
                    <br />
                    <small style={{ opacity: 0.7 }}>{b.author}</small>
                  </TableCell>
                  <TableCell sx={{ display: { xs: 'none', sm: 'table-cell' } }}>{formatPrice(b.price)}</TableCell>
                  <TableCell>
                    <Chip size="small" label={b.stock === 0 ? 'Tükendi' : `${b.stock} adet`}
                      color={b.stock === 0 ? 'error' : b.stock <= 5 ? 'warning' : 'default'} />
                  </TableCell>
                  <TableCell>
                    <TextField size="small" type="number" value={draft} sx={{ width: 90 }}
                      onChange={(e) => setDrafts({ ...drafts, [b.id]: e.target.value })}
                      onKeyDown={(e) => e.key === 'Enter' && changed && save(b)}
                      slotProps={{ htmlInput: { min: 0, 'aria-label': `${b.title} yeni stok` } }} />
                  </TableCell>
                  <TableCell>
                    <Button size="small" variant="contained" disabled={!changed} onClick={() => save(b)}>Kaydet</Button>
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </TableContainer>
      <Snackbar open={!!toast} autoHideDuration={3000} onClose={() => setToast(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
        {toast ? <Alert severity={toast.type} variant="filled" onClose={() => setToast(null)}>{toast.text}</Alert> : <span />}
      </Snackbar>
    </>
  )
}
