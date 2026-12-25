import {
  Building2,
  MapPin,
  House,
  KeyRound
} from 'lucide-react'

import { properties } from '@/data/properties'

function StatsSection() {

  const totalProperties = properties.length

  const totalLocalities = new Set(
    properties.map((property) => property.locality)
  ).size

  const totalPropertyTypes = new Set(
    properties.map((property) => property.type)
  ).size

  const rentalProperties = properties.filter(
    (property) => property.purpose === 'rent'
  ).length

  const stats = [
    {
      id: 1,
      icon: Building2,
      value: totalProperties,
      label: 'Property Listings'
    },
    {
      id: 2,
      icon: MapPin,
      value: totalLocalities,
      label: 'Localities Covered'
    },
    {
      id: 3,
      icon: House,
      value: totalPropertyTypes,
      label: 'Property Types'
    },
    {
      id: 4,
      icon: KeyRound,
      value: rentalProperties,
      label: 'Rental Properties'
    }
  ]

  return (
    <section className="py-16 bg-emerald-900 text-white">

      <div className="max-w-7xl mx-auto px-6">

        {/* Section Heading */}
        <div className="text-center mb-12">

          <h2 className="text-3xl md:text-4xl font-bold">
            HomeHunt at a Glance
          </h2>

          <p className="mt-3 text-emerald-100">
            Explore our growing collection of properties.
          </p>

        </div>

        {/* Statistics Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">

          {stats.map((stat) => {

            const Icon = stat.icon

            return (
              <div
                key={stat.id}
                className="flex flex-col items-center text-center gap-3"
              >

                <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center">

                  <Icon
                    size={30}
                    className="text-emerald-200"
                  />

                </div>

                <h3 className="text-3xl md:text-4xl font-bold">
                  {stat.value}
                </h3>

                <p className="text-sm md:text-base text-emerald-100">
                  {stat.label}
                </p>

              </div>
            )
          })}

        </div>

      </div>

    </section>
  )
}

export default StatsSection