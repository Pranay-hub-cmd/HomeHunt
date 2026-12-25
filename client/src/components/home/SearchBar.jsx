import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, MapPin } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'

function SearchBar() {

  const [purpose, setPurpose] = useState('buy')
  const [location, setLocation] = useState('')
  const [propertyType, setPropertyType] = useState('all')

  const navigate = useNavigate()

  const propertyTypes = [
    { label: 'All Properties', value: 'all' },
    { label: 'Apartment', value: 'apartment' },
    { label: 'Villa', value: 'villa' },
    { label: 'Independent House', value: 'house' },
    { label: 'Plot', value: 'plot' }
  ]

  function handleSearch(e) {
    e.preventDefault()

    const params = new URLSearchParams({
      purpose: purpose,
      location: location.trim(),
      type: propertyType
    })

    navigate(`/properties?${params.toString()}`)
  }

  return (
    <form
      onSubmit={handleSearch}
      className="w-full max-w-4xl mx-auto bg-white rounded-xl p-4 md:p-6 shadow-xl text-left text-gray-900"
    >

      {/* Buy and Rent Options */}
      <div className="flex gap-2 mb-5">

        {['buy', 'rent'].map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={purpose === option}
            onClick={() => setPurpose(option)}
            className={cn(
              'px-6 py-2 rounded-lg font-medium capitalize transition-colors',
              purpose === option
                ? 'bg-emerald-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            )}
          >
            {option}
          </button>
        ))}

      </div>

      {/* Search Fields */}
      <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr_auto] gap-4 items-end">

        {/* Location Input */}
        <div>
          <label
            htmlFor="location"
            className="block text-sm font-medium mb-2"
          >
            Location
          </label>

          <div className="relative">

            <MapPin
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
            />

            <Input
              id="location"
              type="text"
              placeholder="Enter city or locality"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="pl-10 h-12"
            />

          </div>
        </div>

        {/* Property Type */}
        <div>
          <label
            htmlFor="propertyType"
            className="block text-sm font-medium mb-2"
          >
            Property Type
          </label>

          <select
            id="propertyType"
            value={propertyType}
            onChange={(e) => setPropertyType(e.target.value)}
            className="w-full h-12 border border-gray-300 rounded-lg px-3 bg-white text-gray-700 outline-none focus:ring-2 focus:ring-emerald-500"
          >
            {propertyTypes.map((type) => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
        </div>

        {/* Search Button */}
        <Button
          type="submit"
          className="h-12 px-8 bg-emerald-600 hover:bg-emerald-700 text-white"
        >
          <Search size={20} />
          Search
        </Button>

      </div>

    </form>
  )
}

export default SearchBar