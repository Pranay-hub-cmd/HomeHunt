import { Link } from 'react-router-dom'
import {
  MapPin,
  BedDouble,
  Bath,
  Maximize,
  Heart,
  ArrowRight
} from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { formatPrice } from '@/utils/formatPrice'

function PropertyCard({ property }) {

  const {
    id,
    title,
    type,
    purpose,
    price,
    city,
    locality,
    bedrooms,
    bathrooms,
    area,
    image
  } = property

  return (
    <Card className="group h-full overflow-hidden p-0 gap-0 transition-all duration-300 hover:shadow-xl">

      {/* Property Image */}
      <div className="relative h-56 overflow-hidden">

        <img
          src={image}
          alt={title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Sale or Rent Badge */}
        <span
          className={`absolute top-3 left-3 px-3 py-1 rounded-md text-sm font-medium text-white ${
            purpose === 'buy'
              ? 'bg-emerald-600'
              : 'bg-blue-600'
          }`}
        >
          {purpose === 'buy' ? 'For Sale' : 'For Rent'}
        </span>

        {/* Bookmark Button - Future Feature */}
        <button
          type="button"
          aria-label="Save property (coming soon)"
          disabled
          className="absolute top-3 right-3 bg-white p-2 rounded-full shadow-md disabled:cursor-not-allowed"
        >
          <Heart size={20} className="text-gray-600" />
        </button>

      </div>

      {/* Property Information */}
      <div className="p-5 flex flex-col flex-1 gap-3">

        {/* Price and Property Type */}
        <div className="flex items-center justify-between gap-2 flex-wrap">

          <h3 className="text-2xl font-bold text-emerald-600">
            {formatPrice(price, purpose)}
          </h3>

          <span className="bg-gray-100 text-gray-600 text-xs px-3 py-1 rounded-md capitalize">
            {type === 'house' ? 'Independent House' : type}
          </span>

        </div>

        {/* Property Title */}
        <h4 className="text-lg font-semibold text-gray-900">
          {title}
        </h4>

        {/* Property Location */}
        <div className="flex items-center gap-2 text-gray-500 text-sm">

          <MapPin size={16} className="shrink-0" />

          <span>
            {locality}, {city}
          </span>

        </div>

        {/* Property Specifications */}
        <div className="flex flex-wrap items-center gap-4 border-t border-gray-200 pt-4 text-sm text-gray-600">

          {type !== 'plot' && (
            <>
              <div className="flex items-center gap-1">
                <BedDouble size={18} />
                <span>{bedrooms} Beds</span>
              </div>

              <div className="flex items-center gap-1">
                <Bath size={18} />
                <span>{bathrooms} Baths</span>
              </div>
            </>
          )}

          <div className="flex items-center gap-1">
            <Maximize size={18} />
            <span>{area} sqft</span>
          </div>

        </div>

        {/* View Details */}
        <Link
          to={`/properties/${id}`}
          className="mt-auto pt-3"
        >
          <Button
            render={<span />}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white"
          >
            View Details
            <ArrowRight size={16} />
          </Button>
        </Link>

      </div>

    </Card>
  )
}

export default PropertyCard