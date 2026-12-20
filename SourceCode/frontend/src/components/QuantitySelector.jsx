import { IconButton, Stack, Typography } from '@mui/material'
import AddIcon from '@mui/icons-material/Add'
import RemoveIcon from '@mui/icons-material/Remove'

/** - 2 + şeklinde adet seçici. */
export default function QuantitySelector({ value, max, onChange, size = 'medium' }) {
  return (
    <Stack direction="row"
      sx={{ alignItems: 'center', border: 1, borderColor: 'divider', borderRadius: 2, width: 'fit-content' }}>
      <IconButton size={size} aria-label="Azalt" disabled={value <= 1} onClick={() => onChange(value - 1)}>
        <RemoveIcon fontSize="small" />
      </IconButton>
      <Typography sx={{ minWidth: 32, textAlign: 'center' }} aria-live="polite">{value}</Typography>
      <IconButton size={size} aria-label="Artır" disabled={value >= max} onClick={() => onChange(value + 1)}>
        <AddIcon fontSize="small" />
      </IconButton>
    </Stack>
  )
}
