export const normalizeProduct = (product = {}) => ({
  ...product,
  id: Number(product.id),
  title: String(product.title || ''),
  price: Number(product.price) || 0,
  description: String(product.description || ''),
  category: String(product.category || ''),
  image: String(product.image || ''),
  rating: {
    rate: Number(product.rating?.rate) || 0,
    count: Number(product.rating?.count) || 0
  }
})

export const normalizeProducts = (products) => (Array.isArray(products) ? products.map(normalizeProduct) : [])

export const getProductCategories = (products) => {
  return [...new Set(products.map((product) => product.category).filter(Boolean))].sort((a, b) => a.localeCompare(b))
}

export const filterAndSortProducts = (products, options = {}) => {
  const query = String(options.query || '').trim().toLowerCase()
  const categories = Array.isArray(options.categories) ? options.categories : []
  const sort = options.sort || 'default'

  const filtered = products.filter((product) => {
    const matchesQuery = !query || [product.title, product.description, product.category]
      .some((value) => String(value).toLowerCase().includes(query))

    const matchesCategory = !categories.length || categories.includes(product.category)

    return matchesQuery && matchesCategory
  })

  return [...filtered].sort((a, b) => {
    switch (sort) {
      case 'price-asc':
        return a.price - b.price
      case 'price-desc':
        return b.price - a.price
      case 'rating-desc':
        return b.rating.rate - a.rating.rate
      case 'count-desc':
        return b.rating.count - a.rating.count
      default:
        return a.id - b.id
    }
  })
}

export const formatPrice = (value) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 2
  }).format(Number(value) || 0)
}

export const humanizeCategory = (category) => {
  if (!category) return '—'
  return category
    .split(' ')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ')
}
