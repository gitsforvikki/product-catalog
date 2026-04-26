import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import Chip from '@mui/material/Chip'
import Paper from '@mui/material/Paper'
import Divider from '@mui/material/Divider'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { catalog, getItemBySlug, slugify } from '@/lib/catalog'
import { getCategoryColor } from '@/lib/categoryColors'

export async function generateStaticParams() {
  return catalog.map((item) => ({
    category: slugify(item.category),
    slug: slugify(item.itemname),
  }))
}

export default async function ItemPage({
  params,
}: {
  params: Promise<{ category: string; slug: string }>
}) {
  const { category, slug } = await params
  const item = getItemBySlug(category, slug)

  if (!item) notFound()

  const color = getCategoryColor(item.category)

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Link href="/" style={{ textDecoration: 'none' }}>
        <Typography
          color="text.secondary"
          sx={{ mb: 3, display: 'inline-block', '&:hover': { color: 'text.primary' } }}
        >
          ← Back to Catalog
        </Typography>
      </Link>

      <Box
        component="img"
        src={item.image}
        alt={item.itemname}
        sx={{
          width: '100%',
          maxHeight: 400,
          objectFit: 'cover',
          borderRadius: 1,
          borderTop: `4px solid ${color}`,
          display: 'block',
          mb: 3,
        }}
      />

      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3, flexWrap: 'wrap' }}>
        <Typography variant="h4" sx={{ fontWeight: 700 }}>
          {item.itemname}
        </Typography>
        <Chip
          label={item.category}
          sx={{ bgcolor: color, color: '#fff', fontWeight: 600 }}
        />
      </Box>

      <Paper variant="outlined">
        {item.itemprops.map((prop, i) => (
          <Box key={prop.label}>
            {i > 0 && <Divider />}
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                px: 2,
                py: 1.5,
              }}
            >
              <Typography
                variant="caption"
                sx={{ textTransform: 'uppercase', color: 'text.secondary', fontWeight: 600, letterSpacing: 0.5 }}
              >
                {prop.label}
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                {prop.value}
              </Typography>
            </Box>
          </Box>
        ))}
      </Paper>
    </Container>
  )
}
