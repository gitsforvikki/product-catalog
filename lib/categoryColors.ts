const CATEGORY_COLORS: Record<string, string> = {
  Cars: '#E53935',
  Bikes: '#FB8C00',
  Phones: '#1E88E5',
  Computers: '#43A047',
}

export function getCategoryColor(category: string): string {
  return CATEGORY_COLORS[category] ?? '#757575'
}
