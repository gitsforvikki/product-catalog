import Container from '@mui/material/Container'
import Box from '@mui/material/Box'
import Paper from '@mui/material/Paper'
import Skeleton from '@mui/material/Skeleton'

export default function Loading() {
  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Skeleton width={120} height={24} sx={{ mb: 3 }} />
      <Skeleton variant="rectangular" width="100%" height={400} sx={{ borderRadius: 1, mb: 3 }} />
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
        <Skeleton width={240} height={40} />
        <Skeleton width={90} height={32} variant="rounded" />
      </Box>
      <Paper variant="outlined">
        {[0, 1, 2].map((i) => (
          <Box key={i} sx={{ px: 2, py: 1.5 }}>
            <Skeleton width="100%" height={24} />
          </Box>
        ))}
      </Paper>
    </Container>
  )
}
