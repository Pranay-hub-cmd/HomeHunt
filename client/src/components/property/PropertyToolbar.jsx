import {
  Search,
  SlidersHorizontal,
  ChevronDown,
  ChevronUp
} from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useState } from 'react'
import AdvancedFilters from '@/components/property/AdvancedFilters'

const purposes = [
  { label: 'All Properties', value: 'all' },
  { label: 'Buy', value: 'buy' },
  { label: 'Rent', value: 'rent' }
]

const propertyTypes = [
  { label: 'All Property Types', value: 'all' },
  { label: 'Apartment', value: 'apartment' },
  { label: 'Villa', value: 'villa' },
  { label: 'Independent House', value: 'house' },
  { label: 'Plot', value: 'plot' }
]

function PropertyToolbar({
  search,
  onSearchChange,
  purpose,
  onPurposeChange,
  propertyType,
  onPropertyTypeChange,
  advancedFilters,
  onAdvancedFilterChange,
  onResetAdvancedFilters
}) {

  const [showFilters, setShowFilters] = useState(false)
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 md:p-6 shadow-sm">

      {/* Search Row */}
      <div className="flex flex-col sm:flex-row gap-3">

        <div className="relative flex-1">

          <Search
            size={20}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
          />

          <Input
            type="search"
            aria-label="Search properties"
            placeholder="Search city, locality or property..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            className="h-12 pl-10"
          />

        </div>

        <Button
  type="button"
  aria-expanded={showFilters}
  aria-controls="advanced-filters-panel"
  onClick={() => setShowFilters(prev => !prev)}
  className="h-12 px-6 bg-emerald-600 hover:bg-emerald-700 text-white"
>
  <SlidersHorizontal size={18} />

  Filters

  {showFilters
    ? <ChevronUp size={16} />
    : <ChevronDown size={16} />
  }
</Button>

      </div>

      {/* Filter Row */}
      <div className="mt-5 pt-5 border-t border-gray-200 flex flex-col lg:flex-row lg:items-center justify-between gap-4">

        {/* Buy / Rent Tabs */}
        <div className="flex flex-wrap gap-2">

          {purposes.map((item) => (
            <button
              key={item.value}
              type="button"
              aria-pressed={purpose === item.value}
              onClick={() => onPurposeChange(item.value)}
              className={cn(
                'px-4 py-2 rounded-lg text-sm font-medium transition-colors',
                purpose === item.value
                  ? 'bg-emerald-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              )}
            >
              {item.label}
            </button>
          ))}
          {showFilters && (
  <div id="advanced-filters-panel">
    <AdvancedFilters
      purpose={purpose}
      filters={advancedFilters}
      onFilterChange={onAdvancedFilterChange}
      onReset={onResetAdvancedFilters}
    />
  </div>
)}

        </div>

        {/* Property Type */}
        <select
          aria-label="Property type"
          value={propertyType}
          onChange={(e) => onPropertyTypeChange(e.target.value)}
          className="w-full lg:w-56 h-11 px-3 border border-gray-200 rounded-lg bg-white text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-emerald-500"
        >

          {propertyTypes.map((type) => (
            <option key={type.value} value={type.value}>
              {type.label}
            </option>
          ))}

        </select>

      </div>

    </div>
  )
}

export default PropertyToolbar