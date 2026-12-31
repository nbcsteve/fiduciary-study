import { createTheme } from '@mui/material/styles'

export const appTheme = createTheme({
  palette: {
    primary: { main: '#7c4dff' },
    secondary: { main: '#ff6f91' },
    background: { default: '#f8f7ff', paper: '#ffffff' },
  },
  shape: { borderRadius: 18 },
  typography: {
    fontFamily: '"Nunito", "Segoe UI", sans-serif',
    h1: { fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 800 },
    h2: { fontWeight: 800 },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { minHeight: 48, fontWeight: 800, textTransform: 'none' },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: { border: '1px solid rgba(124,77,255,0.12)' },
      },
    },
  },
})
