import { Link } from 'react-router-dom'
import { House, ArrowRight } from 'lucide-react'

function CTASection() {
  return (
    <section className="py-16 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-600 to-emerald-900 px-6 py-16 md:py-20 text-center text-white">

          {/* Decorative Background */}
          <div
            aria-hidden="true"
            className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-white/10"
          />

          <div
            aria-hidden="true"
            className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-white/10"
          />

          {/* CTA Content */}
          <div className="relative z-10 max-w-3xl mx-auto">

            {/* Icon */}
            <div className="w-16 h-16 mx-auto rounded-full bg-white/15 flex items-center justify-center mb-6">

              <House size={32} />

            </div>

            {/* Heading */}
            <h2 className="text-3xl md:text-5xl font-bold leading-tight">
              Ready to Find Your Dream Home?
            </h2>

            {/* Description */}
            <p className="mt-5 text-emerald-100 text-base md:text-lg max-w-2xl mx-auto">
              Take the first step towards your perfect property.
              Explore HomeHunt and discover a place you can call home.
            </p>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">

              <Link
                to="/properties"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white text-emerald-700 px-6 py-3 rounded-lg font-semibold hover:bg-emerald-50 transition-colors"
              >
                Explore Properties
                <ArrowRight size={20} />
              </Link>

              <Link
                to="/about"
                className="w-full sm:w-auto inline-flex items-center justify-center border border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors"
              >
                Learn More
              </Link>

            </div>

          </div>

        </div>

      </div>

    </section>
  )
}

export default CTASection