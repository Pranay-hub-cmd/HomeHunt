import { Link } from 'react-router-dom'
import { House, ChevronRight } from 'lucide-react'

function PropertyPageHeader() {
  return (
    <section className="bg-emerald-900 text-white py-10 md:py-14">

      <div className="max-w-7xl mx-auto px-6">

        {/* Breadcrumb Navigation */}
        <nav
          aria-label="Breadcrumb"
          className="mb-5"
        >

          <ol className="flex items-center gap-2 text-sm">

            <li>
              <Link
                to="/"
                className="flex items-center gap-2 text-emerald-200 hover:text-white transition-colors"
              >
                <House size={16} />
                Home
              </Link>
            </li>

            <li aria-hidden="true">
              <ChevronRight
                size={16}
                className="text-emerald-300"
              />
            </li>

            <li
              aria-current="page"
              className="font-medium text-white"
            >
              Properties
            </li>

          </ol>

        </nav>

        {/* Page Heading */}
        <h1 className="text-3xl md:text-5xl font-bold leading-tight">
          Explore Properties
        </h1>

        {/* Page Description */}
        <p className="mt-4 text-emerald-100 text-base md:text-lg max-w-2xl leading-relaxed">
          Discover the perfect property for your lifestyle
          and budget. Browse apartments, villas,
          independent houses and plots.
        </p>

      </div>

    </section>
  )
}

export default PropertyPageHeader