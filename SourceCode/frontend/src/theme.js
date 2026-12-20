import { createTheme } from '@mui/material/styles'

/**
 * "Sahaf" teması: eski bir kitapçı / kütüphane hissi.
 * Krem kâğıt arka plan, koyu yeşil cilt rengi, kiremit vurgu, başlıklarda tırnaklı (serif) yazı.
 * Gölge yerine ince çizgiler kullanılır (sade, düz tasarım). Tüm sitenin görünümü bu dosyadan gelir.
 */
const SERIF = 'Georgia, "Times New Roman", serif'
const INK = '#2b2118'
const LINE = '#e3d7c3'

const theme = createTheme({
  palette: {
    primary: { main: '#2f5d50', contrastText: '#fdfaf3' },
    secondary: { main: '#c4643a', contrastText: '#fff' },
    background: { default: '#f5efe3', paper: '#fffdf8' },
    text: { primary: INK, secondary: '#6b5d4f' },
    divider: LINE,
  },
  shape: { borderRadius: 4 },
  typography: {
    fontFamily: '-apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
    h1: { fontFamily: SERIF }, h2: { fontFamily: SERIF }, h3: { fontFamily: SERIF },
    h4: { fontFamily: SERIF, fontWeight: 700 }, h5: { fontFamily: SERIF, fontWeight: 700 },
    h6: { fontFamily: SERIF },
    button: { textTransform: 'none', fontWeight: 600, letterSpacing: 0.2 },
  },
  components: {
    MuiAppBar: {
      defaultProps: { elevation: 0, color: 'inherit' },
      styleOverrides: {
        root: { backgroundColor: '#fffdf8', color: INK, borderBottom: `3px double ${LINE}` },
      },
    },
    MuiPaper: {
      defaultProps: { elevation: 0 },
      styleOverrides: { root: { backgroundImage: 'none' }, outlined: { borderColor: LINE } },
    },
    MuiCard: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: {
          border: `1px solid ${LINE}`,
          transition: 'transform .15s ease, border-color .15s ease',
          '&:hover': { transform: 'translateY(-3px)', borderColor: '#c4643a' },
        },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: { root: { borderRadius: 999, paddingLeft: 18, paddingRight: 18 } },
    },
    MuiChip: {
      styleOverrides: { root: { borderRadius: 4, fontWeight: 500 } },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: { backgroundColor: '#fffdf8' },
        notchedOutline: { borderColor: LINE },
      },
    },
    MuiTab: { styleOverrides: { root: { textTransform: 'none', fontWeight: 600 } } },
    MuiAccordion: {
      defaultProps: { elevation: 0 },
      styleOverrides: { root: { border: `1px solid ${LINE}`, '&:before': { display: 'none' } } },
    },
  },
})

export default theme
