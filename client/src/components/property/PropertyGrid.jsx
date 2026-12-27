import PropertyCard from '@/components/property/PropertyCard'
import EmptyState from '@/components/property/EmptyState'

function PropertyGrid({ properties, onReset }) {

  if (properties.length === 0) {
    return <EmptyState onReset={onReset} />
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

      {properties.map((property) => (
        <PropertyCard
          key={property.id}
          property={property}
        />
      ))}

    </div>
  )
}

export default PropertyGrid