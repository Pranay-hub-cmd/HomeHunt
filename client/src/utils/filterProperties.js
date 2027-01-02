export function filterProperties(properties, filters) {

  const {
    search = '',
    purpose = 'all',
    propertyType = 'all',
    minPrice = '',
    maxPrice = '',
    bedrooms = 'all',
    bathrooms = 'all'
  } = filters

  const searchTerm = search.trim().toLowerCase()

  return properties.filter((property) => {

    const matchesSearch =
      property.title.toLowerCase().includes(searchTerm) ||
      property.city.toLowerCase().includes(searchTerm) ||
      property.locality.toLowerCase().includes(searchTerm)

    const matchesPurpose =
      purpose === 'all' || property.purpose === purpose

    const matchesType =
      propertyType === 'all' || property.type === propertyType

    const matchesMinPrice =
      purpose === 'all' ||
      minPrice === '' ||
      property.price >= Number(minPrice)

    const matchesMaxPrice =
      purpose === 'all' ||
      maxPrice === '' ||
      property.price <= Number(maxPrice)

    const matchesBedrooms =
      bedrooms === 'all' ||
      property.bedrooms >= Number(bedrooms)

    const matchesBathrooms =
      bathrooms === 'all' ||
      property.bathrooms >= Number(bathrooms)

    return (
      matchesSearch &&
      matchesPurpose &&
      matchesType &&
      matchesMinPrice &&
      matchesMaxPrice &&
      matchesBedrooms &&
      matchesBathrooms
    )

  })
}