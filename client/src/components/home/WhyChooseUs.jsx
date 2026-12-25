import {
  Search,
  MapPinned,
  Heart,
  MessagesSquare
} from 'lucide-react'

import { Card } from '@/components/ui/card'

const features = [
  {
    id: 1,
    icon: Search,
    title: 'Smart Property Search',
    description:
      'Find properties that match your location, budget and lifestyle with advanced search filters.'
  },
  {
    id: 2,
    icon: MapPinned,
    title: 'Interactive Map View',
    description:
      'Explore property locations and discover nearby neighbourhoods through interactive maps.'
  },
  {
    id: 3,
    icon: Heart,
    title: 'Save Your Favourites',
    description:
      'Bookmark your favourite properties and access them whenever you need.'
  },
  {
    id: 4,
    icon: MessagesSquare,
    title: 'Direct Communication',
    description:
      'Connect with property owners and enquire about properties that interest you.'
  }
]

function FeatureCard({ icon: Icon, title, description }) {
  return (
    <Card className="group h-full p-6 gap-4 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:border-emerald-500">

      <div className="w-14 h-14 rounded-xl bg-emerald-100 flex items-center justify-center group-hover:bg-emerald-600 transition-colors">

        <Icon
          size={28}
          className="text-emerald-600 group-hover:text-white transition-colors"
        />

      </div>

      <h3 className="text-xl font-semibold text-gray-900">
        {title}
      </h3>

      <p className="text-gray-600 text-sm leading-relaxed">
        {description}
      </p>

    </Card>
  )
}

function WhyChooseUs() {
  return (
    <section className="py-16 bg-gray-50">

      <div className="max-w-7xl mx-auto px-6">

        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12">

          <span className="text-sm font-semibold text-emerald-600 uppercase tracking-widest">
            The HomeHunt Advantage
          </span>

          <h2 className="mt-3 text-3xl md:text-4xl font-bold text-gray-900">
            Why Choose HomeHunt?
          </h2>

          <p className="mt-4 text-gray-600">
            Making your property search simpler,
            smarter and more convenient.
          </p>

        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {features.map((feature) => (
            <FeatureCard
              key={feature.id}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}

        </div>

      </div>

    </section>
  )
}

export default WhyChooseUs