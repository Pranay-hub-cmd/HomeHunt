export function sortProperties(properties, sortBy = 'default') {

  const sortedProperties = [...properties]

  switch (sortBy) {

    case 'price-asc':
      return sortedProperties.sort(
        (a, b) => a.price - b.price
      )

    case 'price-desc':
      return sortedProperties.sort(
        (a, b) => b.price - a.price
      )

    case 'area-asc':
      return sortedProperties.sort(
        (a, b) => a.area - b.area
      )

    case 'area-desc':
      return sortedProperties.sort(
        (a, b) => b.area - a.area
      )

    default:
      return sortedProperties
  }
}