import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Button, ListItemIcon, ListItemText, Menu, MenuItem, Snackbar, Alert, Divider } from '@mui/material'
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder'
import BookmarkIcon from '@mui/icons-material/Bookmark'
import CheckIcon from '@mui/icons-material/Check'
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutlined'
import api from '../api/client'
import { useAuth } from '../context/AuthContext'
import { READING_STATUSES, statusLabel } from '../utils/readingStatus'

/** Kitap detay sayfasındaki "Okuma listeme ekle" düğmesi ve durum menüsü. */
export default function ReadingListButton({ bookId }) {
  const { user } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [status, setStatus] = useState(null)
  const [anchor, setAnchor] = useState(null)
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (!user) return
    api.get('/reading-list')
      .then((res) => setStatus(res.data.find((i) => i.book.id === bookId)?.status || null))
      .catch(() => {})
  }, [user, bookId])

  const handleClick = (e) => {
    if (!user) {
      navigate('/login', { state: { from: location.pathname } })
      return
    }
    setAnchor(e.currentTarget)
  }

  const choose = async (value) => {
    setAnchor(null)
    try {
      await api.put(`/reading-list/${bookId}`, { status: value })
      setStatus(value)
      setMessage(`Okuma listene eklendi: ${statusLabel(value)}`)
    } catch {
      setMessage('İşlem yapılamadı, tekrar dene.')
    }
  }

  const remove = async () => {
    setAnchor(null)
    try {
      await api.delete(`/reading-list/${bookId}`)
      setStatus(null)
      setMessage('Okuma listenden çıkarıldı')
    } catch {
      setMessage('İşlem yapılamadı, tekrar dene.')
    }
  }

  return (
    <>
      <Button variant="outlined" size="large" onClick={handleClick}
        startIcon={status ? <BookmarkIcon /> : <BookmarkBorderIcon />}
        aria-haspopup="menu" aria-expanded={Boolean(anchor)}>
        {status ? statusLabel(status) : 'Okuma listeme ekle'}
      </Button>
      <Menu anchorEl={anchor} open={Boolean(anchor)} onClose={() => setAnchor(null)}>
        {READING_STATUSES.map((s) => (
          <MenuItem key={s.value} selected={status === s.value} onClick={() => choose(s.value)}>
            <ListItemIcon>{status === s.value && <CheckIcon fontSize="small" />}</ListItemIcon>
            <ListItemText>{s.label}</ListItemText>
          </MenuItem>
        ))}
        {status && <Divider />}
        {status && (
          <MenuItem onClick={remove}>
            <ListItemIcon><DeleteOutlineIcon fontSize="small" /></ListItemIcon>
            <ListItemText>Listeden çıkar</ListItemText>
          </MenuItem>
        )}
      </Menu>
      <Snackbar open={Boolean(message)} autoHideDuration={2500} onClose={() => setMessage('')}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
        <Alert severity="info" variant="filled" onClose={() => setMessage('')}>{message}</Alert>
      </Snackbar>
    </>
  )
}
