'use client'

import { ThemeProvider, createTheme, CssBaseline } from '@mui/material'

const theme = createTheme({
  typography: {
    fontFamily: 'var(--font-geist-sans), Arial, sans-serif',
  },
})

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  )
}
