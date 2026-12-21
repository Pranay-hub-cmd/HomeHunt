import { NavLink, Link } from 'react-router-dom'
import { House } from 'lucide-react'

function Navbar() {

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Properties', path: '/properties' },
    { name: 'About', path: '/about' }
  ]

  return (
    <header className="border-b border-gray-200 bg-white">
      <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 text-2xl font-bold text-emerald-600"
        >
          <House size={28} />
          HomeHunt
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === '/'}
              className={({ isActive }) =>
                isActive
                  ? 'text-emerald-600 font-semibold'
                  : 'text-gray-600 hover:text-emerald-600'
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Login Button */}
        <Link
          to="/login"
          className="bg-emerald-600 text-white px-5 py-2 rounded-lg hover:bg-emerald-700"
        >
          Login
        </Link>

      </nav>
    </header>
  )
}

export default Navbar