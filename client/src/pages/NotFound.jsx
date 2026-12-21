import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center">
      <h1 className="text-7xl font-bold text-emerald-600">
        404
      </h1>

      <p className="mt-4 text-xl text-gray-600">
        Page not found
      </p>

      <Link
        to="/"
        className="mt-6 bg-emerald-600 text-white px-6 py-3 rounded-lg"
      >
        Back to Home
      </Link>
    </div>
  )
}

export default NotFound