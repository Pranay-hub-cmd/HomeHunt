import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { House, Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

function Navbar() {

  const [isMenuOpen, setIsMenuOpen] = useState(false)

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
          onClick={() => setIsMenuOpen(false)}
          className="flex items-center gap-2 text-2xl font-bold text-emerald-600"
        >
          <House size={28} />
          HomeHunt
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">

          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === '/'}
              className={({ isActive }) =>
                cn(
                  'transition-colors hover:text-emerald-600',
                  isActive
                    ? 'text-emerald-600 font-semibold'
                    : 'text-gray-600'
                )
              }
            >
              {link.name}
            </NavLink>
          ))}

        </div>

        {/* Desktop Login */}
        <Link
          to="/login"
          className="hidden md:inline-flex bg-emerald-600 text-white px-5 py-2 rounded-lg hover:bg-emerald-700"
        >
          Login
        </Link>

        {/* Mobile Menu Button */}
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X /> : <Menu />}
        </Button>

      </nav>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div
          id="mobile-navigation"
          className="md:hidden border-t px-6 py-4 space-y-4"
        >

          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === '/'}
              onClick={() => setIsMenuOpen(false)}
              className={({ isActive }) =>
                cn(
                  'block py-2',
                  isActive
                    ? 'text-emerald-600 font-semibold'
                    : 'text-gray-600'
                )
              }
            >
              {link.name}
            </NavLink>
          ))}

          <Link
            to="/login"
            onClick={() => setIsMenuOpen(false)}
            className="block text-center bg-emerald-600 text-white px-5 py-2 rounded-lg"
          >
            Login
          </Link>

        </div>
      )}

    </header>
  )
}

export default Navbar