
import SearchBar from '@/components/home/SearchBar'

function HeroSection() {
  return (
    <section
      className="relative min-h-[600px] flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage: "url('/images/hero-house.jpg')"
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Hero Content */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-6 py-16 text-center text-white">

        <span className="text-emerald-300 font-semibold tracking-widest uppercase text-sm">
          Your Dream Home Awaits
        </span>

        <h1 className="mt-4 text-4xl md:text-6xl font-bold leading-tight">
          Find Your Perfect
          <span className="text-emerald-400"> Home</span>
        </h1>

        <p className="mt-6 text-lg md:text-xl text-gray-200 max-w-2xl mx-auto">
          Discover apartments, villas and independent houses
          in your favourite locations. Your next home is
          just a search away.
        </p>

       <div className="mt-10">
  <SearchBar />
</div>

      </div>
    </section>
  )
}

export default HeroSection