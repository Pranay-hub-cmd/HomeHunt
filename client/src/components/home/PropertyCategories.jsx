import { Link } from 'react-router-dom'
import {
  Building2,
  House,
  HousePlus,
  Map,
  ArrowRight
} from 'lucide-react'
import { Card } from '@/components/ui/card'

function PropertyCategories() {

  const categories = [
    {
      id: 1,
      name: 'Apartments',
      type: 'apartment',
      icon: Building2,
      description: 'Modern urban living'
    },
    {
      id: 2,
      name: 'Villas',
      type: 'villa',
      icon: House,
      description: 'Luxury and comfort'
    },
    {
      id: 3,
      name: 'Independent Houses',
      type: 'house',
      icon: HousePlus,
      description: 'Your own private space'
    },
    {
      id: 4,
      name: 'Plots',
      type: 'plot',
      icon: Map,
      description: 'Build your dream home'
    }
  ]

  return (
    <section className="py-16 bg-gray-50">

      <div className="max-w-7xl mx-auto px-6">

        {/* Section Heading */}
        <div className="text-center mb-12">

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Explore by Property Type
          </h2>

          <p className="mt-4 text-gray-600">
            Find the right property that suits your lifestyle.
          </p>

        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {categories.map((category) => {

            const Icon = category.icon

            return (
              <Link
                key={category.id}
                to={`/properties?type=${category.type}`}
                className="group block h-full rounded-xl focus-visible:outline-2 focus-visible:outline-emerald-600"
              >

                <Card className="h-full p-6 text-center items-center gap-4 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-emerald-500">

                  {/* Category Icon */}
                  <div className="w-16 h-16 rounded-xl bg-emerald-100 flex items-center justify-center mx-auto group-hover:bg-emerald-600 transition-colors">

                    <Icon
                      size={32}
                      className="text-emerald-600 group-hover:text-white transition-colors"
                    />

                  </div>

                  {/* Category Name */}
                  <h3 className="text-xl font-semibold text-gray-900">
                    {category.name}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-gray-500">
                    {category.description}
                  </p>

                  {/* Explore Link */}
                  <div className="flex items-center justify-center gap-2 text-emerald-600 font-medium mt-auto">

                    Explore

                    <ArrowRight
                      size={16}
                      className="group-hover:translate-x-1 transition-transform"
                    />

                  </div>

                </Card>

              </Link>
            )
          })}

        </div>

      </div>

    </section>
  )
}

export default PropertyCategories