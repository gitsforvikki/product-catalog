import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardMedia from '@mui/material/CardMedia'
import CardActionArea from '@mui/material/CardActionArea'
import Typography from '@mui/material/Typography'
import type { CatalogItem } from '@/lib/catalog'

type Props = {
  item: CatalogItem
  color: string
}

export default function ItemCard({ item, color }: Props) {
  return (
    <Card
      sx={{
        minWidth: 220,
        maxWidth: 220,
        flexShrink: 0,
        borderTop: `4px solid ${color}`,
        transition: 'box-shadow 0.2s',
        '&:hover': { boxShadow: 6 },
      }}
    >
      <CardActionArea>
        <CardMedia
          component="img"
          height={140}
          image={item.image}
          alt={item.itemname}
          sx={{ objectFit: 'cover' }}
        />
        <CardContent sx={{ pb: '12px !important' }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 600 }} noWrap title={item.itemname}>
            {item.itemname}
          </Typography>
          {item.itemprops[0] && (
            <Typography variant="caption" color="textSecondary" sx={{ display: 'block' }} noWrap>
              {item.itemprops[0].label}: {item.itemprops[0].value}
            </Typography>
          )}
        </CardContent>
      </CardActionArea>
    </Card>
  )
}
