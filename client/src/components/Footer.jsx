import { House } from 'lucide-react'

function Footer() {
  return (
    <footer className="bg-slate-900 text-gray-300">

      <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">

        <div className="flex items-center gap-2 text-xl font-bold text-white">
          <House size={24} />
          HomeHunt
        </div>

        <p className="text-sm">
          Find your perfect place to call home.
        </p>

        <p className="text-sm">
          © {new Date().getFullYear()} HomeHunt.
          All rights reserved.
        </p>

      </div>

    </footer>
  )
}

export default Footer