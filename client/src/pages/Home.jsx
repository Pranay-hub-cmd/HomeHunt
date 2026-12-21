
import { Link } from 'react-router-dom'

function Home() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center bg-slate-50">
      <h1 className="text-5xl font-bold text-emerald-600">
        HomeHunt
      </h1>

      <p className="mt-4 text-lg text-slate-600">
        Find your perfect place to call home.
      </p>

      <Link
        to="/properties"
        className="mt-6 rounded-lg bg-emerald-600 px-6 py-3 text-white hover:bg-emerald-700"
      >
        Explore Properties
      </Link>
    </div>
  )
}

export default Home