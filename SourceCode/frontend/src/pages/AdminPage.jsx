import { useCallback, useEffect, useState } from 'react'
import { Badge, Box, Container, Paper, Tab, Tabs, Typography } from '@mui/material'
import LibraryAddOutlinedIcon from '@mui/icons-material/LibraryAddOutlined'
import InventoryOutlinedIcon from '@mui/icons-material/Inventory2Outlined'
import QuestionAnswerOutlinedIcon from '@mui/icons-material/QuestionAnswerOutlined'
import api from '../api/client'
import AddBookTab from '../components/admin/AddBookTab'
import StockTab from '../components/admin/StockTab'
import QuestionsTab from '../components/admin/QuestionsTab'
import usePageTitle from '../utils/usePageTitle'

/** Admin paneli: Kitap Ekle, Stok ve Sorular sekmeleri. Sadece ADMIN girebilir (ProtectedRoute). */
export default function AdminPage() {
  usePageTitle('Admin Paneli')
  const [tab, setTab] = useState(0)
  const [pending, setPending] = useState(0)
  const [booksVersion, setBooksVersion] = useState(0)

  const loadPending = useCallback(() => {
    api.get('/admin/questions/pending-count').then((res) => setPending(res.data.count)).catch(() => {})
  }, [])

  useEffect(loadPending, [loadPending])

  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 700 }}>Admin Paneli</Typography>
      <Paper>
        <Tabs value={tab} onChange={(_, v) => setTab(v)} variant="scrollable" allowScrollButtonsMobile
          sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tab icon={<LibraryAddOutlinedIcon />} iconPosition="start" label="Kitap Ekle" />
          <Tab icon={<InventoryOutlinedIcon />} iconPosition="start" label="Stok" />
          <Tab iconPosition="start" label="Sorular"
            icon={<Badge badgeContent={pending} color="error"><QuestionAnswerOutlinedIcon /></Badge>} />
        </Tabs>
        <Box sx={{ p: { xs: 2, sm: 3 } }}>
          {tab === 0 && <AddBookTab onAdded={() => setBooksVersion((v) => v + 1)} />}
          {tab === 1 && <StockTab refreshKey={booksVersion} />}
          {tab === 2 && <QuestionsTab onAnswered={loadPending} />}
        </Box>
      </Paper>
    </Container>
  )
}
