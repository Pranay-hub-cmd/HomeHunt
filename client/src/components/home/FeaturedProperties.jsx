import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import PropertyCard from '@/components/property/PropertyCard'
import { properties } from '@/data/properties'

function FeaturedProperties() {

  const featuredProperties = properties
    .filter((property) => property.featured)
    .slice(0, 4)

  return (
    <section className="py-16 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">

          <div>

            <span className="text-sm font-semibold text-emerald-600 uppercase tracking-widest">
              Handpicked For You
            </span>

            <h2 className="mt-2 text-3xl md:text-4xl font-bold text-gray-900">
              Featured Properties
            </h2>

            <p className="mt-3 text-gray-600">
              Explore our selection of premium properties
              in your favourite locations.
            </p>

          </div>

          <Link
            to="/properties"
            className="inline-flex items-center justify-center gap-2 border border-emerald-600 text-emerald-600 px-5 py-3 rounded-lg font-medium hover:bg-emerald-600 hover:text-white transition-colors self-start md:self-auto"
          >
            View All Properties
            <ArrowRight size={18} />
          </Link>

        </div>

        {/* Featured Property Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {featuredProperties.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
            />
          ))}

        </div>

      </div>

    </section>
  )
}

export default FeaturedProperties