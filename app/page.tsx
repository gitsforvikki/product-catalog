import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import Chip from '@mui/material/Chip'
import Link from 'next/link'
import { catalog, slugify } from '@/lib/catalog'
import { getCategoryColor } from '@/lib/categoryColors'
import ItemCard from '@/app/components/ItemCard'

const CATEGORY_ORDER = ['Cars', 'Bikes', 'Phones', 'Computers']

export default function Home() {
  const grouped = CATEGORY_ORDER.reduce<Record<string, typeof catalog>>(
    (acc, cat) => {
      acc[cat] = catalog.filter((item) => item.category === cat)
      return acc
    },
    {}
  )

  return (
    <>
      <Box
        component="header"
        sx={{
          py: 4,
          textAlign: 'center',
          borderBottom: '1px solid',
          borderColor: 'divider',
          background: '#fafafa',
        }}
      >
        <Typography variant="h4" sx={{ fontWeight: 700 }} gutterBottom>
          Product Catalog
        </Typography>
        <Typography variant="subtitle1" color="text.secondary">
          Browse Cars, Bikes, Phones &amp; Computers
        </Typography>
      </Box>

      <Container maxWidth="lg" sx={{ py: 5 }}>
        {CATEGORY_ORDER.map((category) => {
          const items = grouped[category]
          const color = getCategoryColor(category)
          return (
            <Box key={category} sx={{ mb: 6 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
                <Typography variant="h5" sx={{ color, fontWeight: 700 }}>
                  {category}
                </Typography>
                <Chip
                  label={`${items.length} items`}
                  size="small"
                  sx={{ bgcolor: color, color: '#fff', fontWeight: 600 }}
                />
              </Box>
              <Box
                sx={{
                  display: 'flex',
                  gap: 2,
                  overflowX: 'auto',
                  pb: 1,
                  '&::-webkit-scrollbar': { height: 6 },
                  '&::-webkit-scrollbar-thumb': {
                    bgcolor: 'divider',
                    borderRadius: 3,
                  },
                }}
              >
                {items.map((item) => (
                  <Link
                    key={item.itemname}
                    href={`/item/${slugify(item.category)}/${slugify(item.itemname)}`}
                    style={{ textDecoration: 'none' }}
                  >
                    <ItemCard item={item} color={color} />
                  </Link>
                ))}
              </Box>
            </Box>
          )
        })}
      </Container>
    </>
  )
}
