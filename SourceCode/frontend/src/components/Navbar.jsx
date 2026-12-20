import { useState } from 'react'
import {
  AppBar, Badge, Box, Button, Container, Divider, Drawer, IconButton, List, ListItemButton, ListItemIcon,
  ListItemText, Toolbar, Typography,
} from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import BookmarkIcon from '@mui/icons-material/Bookmark'
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined'
import MenuBookOutlinedIcon from '@mui/icons-material/MenuBookOutlined'
import BookmarksOutlinedIcon from '@mui/icons-material/BookmarksOutlined'
import ReceiptLongOutlinedIcon from '@mui/icons-material/ReceiptLongOutlined'
import AdminPanelSettingsOutlinedIcon from '@mui/icons-material/AdminPanelSettingsOutlined'
import LogoutIcon from '@mui/icons-material/Logout'
import LoginIcon from '@mui/icons-material/Login'
import PersonAddAltOutlinedIcon from '@mui/icons-material/PersonAddAltOutlined'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'

/**
 * Üst menü. Masaüstünde bağlantılar yan yana, telefonda (md altı) soldan açılan menüde.
 * Bulunulan sayfanın bağlantısı vurgulanır (kullanıcı nerede olduğunu bilsin).
 */
export default function Navbar() {
  const { user, isAdmin, logout } = useAuth()
  const { count } = useCart()
  const navigate = useNavigate()
  const [drawerOpen, setDrawerOpen] = useState(false)

  const handleLogout = async () => {
    setDrawerOpen(false)
    await logout()
    navigate('/')
  }

  const links = [
    { to: '/', label: 'Kitaplar', icon: <MenuBookOutlinedIcon />, show: true, end: true },
    { to: '/reading-list', label: 'Okuma Listem', icon: <BookmarksOutlinedIcon />, show: Boolean(user) },
    { to: '/orders', label: 'Siparişlerim', icon: <ReceiptLongOutlinedIcon />, show: Boolean(user) },
    { to: '/admin', label: 'Admin Paneli', icon: <AdminPanelSettingsOutlinedIcon />, show: isAdmin },
  ].filter((l) => l.show)

  // Bulunulan sayfa: kiremit renkli alt çizgi
  const activeStyle = { color: 'secondary.main', boxShadow: 'inset 0 -2px 0 currentColor', borderRadius: 0 }

  return (
    <AppBar position="sticky">
      <Container disableGutters>
        <Toolbar sx={{ gap: 1 }}>
          <IconButton color="inherit" edge="start" aria-label="Menüyü aç"
            onClick={() => setDrawerOpen(true)} sx={{ display: { md: 'none' } }}>
            <MenuIcon />
          </IconButton>

          <Box component={Link} to="/"
            sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: 'inherit', textDecoration: 'none', mr: 2 }}>
            <BookmarkIcon sx={{ color: 'secondary.main' }} />
            <Typography variant="h5" component="span" sx={{ fontWeight: 700, fontStyle: 'italic' }}>
              Ayraç
            </Typography>
            <Typography component="span" variant="caption"
              sx={{ display: { xs: 'none', sm: 'inline' }, ml: 1, color: 'text.secondary', letterSpacing: 2, textTransform: 'uppercase' }}>
              kitapçı
            </Typography>
          </Box>

          <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 0.5 }}>
            {links.map((l) => (
              <Button key={l.to} color="inherit" component={NavLink} to={l.to} end={l.end}
                sx={{ '&.active': activeStyle }}>
                {l.label}
              </Button>
            ))}
          </Box>

          <Box sx={{ flexGrow: 1 }} />

          <IconButton color="inherit" component={NavLink} to="/cart" aria-label={`Sepet, ${count} ürün`}
            sx={{ '&.active': activeStyle }}>
            <Badge badgeContent={count} color="secondary">
              <ShoppingCartOutlinedIcon />
            </Badge>
          </IconButton>

          <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 1 }}>
            {user ? (
              <>
                <Typography component="span" variant="body2" sx={{ mx: 1, color: 'text.secondary' }}>
                  {user.displayName || user.email}
                </Typography>
                <Button color="primary" variant="outlined" onClick={handleLogout}>Çıkış</Button>
              </>
            ) : (
              <>
                <Button color="inherit" component={Link} to="/login">Giriş Yap</Button>
                <Button color="primary" variant="contained" component={Link} to="/register">Kayıt Ol</Button>
              </>
            )}
          </Box>
        </Toolbar>
      </Container>

      <Drawer open={drawerOpen} onClose={() => setDrawerOpen(false)}>
        <Box sx={{ width: 260 }} role="navigation">
          <Box sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
            <BookmarkIcon color="secondary" />
            <Box>
              <Typography sx={{ fontWeight: 700, fontFamily: 'Georgia, serif' }}>Ayraç</Typography>
              {user && (
                <Typography variant="body2" color="text.secondary" noWrap>
                  {user.displayName || user.email}
                </Typography>
              )}
            </Box>
          </Box>
          <Divider />
          <List>
            {links.map((l) => (
              <ListItemButton key={l.to} component={NavLink} to={l.to} end={l.end}
                onClick={() => setDrawerOpen(false)}
                sx={{ '&.active': { bgcolor: 'action.selected', fontWeight: 600 } }}>
                <ListItemIcon>{l.icon}</ListItemIcon>
                <ListItemText primary={l.label} />
              </ListItemButton>
            ))}
          </List>
          <Divider />
          <List>
            {user ? (
              <ListItemButton onClick={handleLogout}>
                <ListItemIcon><LogoutIcon /></ListItemIcon>
                <ListItemText primary="Çıkış" />
              </ListItemButton>
            ) : (
              <>
                <ListItemButton component={Link} to="/login" onClick={() => setDrawerOpen(false)}>
                  <ListItemIcon><LoginIcon /></ListItemIcon>
                  <ListItemText primary="Giriş Yap" />
                </ListItemButton>
                <ListItemButton component={Link} to="/register" onClick={() => setDrawerOpen(false)}>
                  <ListItemIcon><PersonAddAltOutlinedIcon /></ListItemIcon>
                  <ListItemText primary="Kayıt Ol" />
                </ListItemButton>
              </>
            )}
          </List>
        </Box>
      </Drawer>
    </AppBar>
  )
}
