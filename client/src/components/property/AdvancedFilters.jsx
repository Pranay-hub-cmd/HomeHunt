import { RotateCcw } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const roomOptions = [
  { label: 'Any', value: 'all' },
  { label: '1+', value: '1' },
  { label: '2+', value: '2' },
  { label: '3+', value: '3' },
  { label: '4+', value: '4' }
]

function AdvancedFilters({
  purpose,
  filters,
  onFilterChange,
  onReset
}) {

  const {
    minPrice,
    maxPrice,
    bedrooms,
    bathrooms
  } = filters

  const invalidPriceRange =
    minPrice !== '' &&
    maxPrice !== '' &&
    Number(minPrice) > Number(maxPrice)

  return (
    <div className="mt-5 pt-5 border-t border-gray-200">

      {/* Header */}
      <div className="flex items-center justify-between mb-5">

        <h3 className="text-lg font-semibold text-gray-900">
          Advanced Filters
        </h3>

        <Button
          type="button"
          variant="ghost"
          onClick={onReset}
          className="text-emerald-600"
        >
          <RotateCcw size={16} />
          Clear
        </Button>

      </div>

      {/* Price Range */}
      {purpose !== 'all' ? (
        <div className="mb-6">

          <h4 className="text-sm font-medium text-gray-700 mb-3">
            {purpose === 'rent'
              ? 'Monthly Rent (₹)'
              : 'Purchase Price (₹)'}
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            <div>
              <label
                htmlFor="minPrice"
                className="block text-sm text-gray-600 mb-2"
              >
                Minimum Price
              </label>

              <Input
                id="minPrice"
                type="number"
                min="0"
                placeholder="No minimum"
                value={minPrice}
                onChange={(e) =>
                  onFilterChange('minPrice', e.target.value)
                }
              />
            </div>

            <div>
              <label
                htmlFor="maxPrice"
                className="block text-sm text-gray-600 mb-2"
              >
                Maximum Price
              </label>

              <Input
                id="maxPrice"
                type="number"
                min="0"
                placeholder="No maximum"
                value={maxPrice}
                onChange={(e) =>
                  onFilterChange('maxPrice', e.target.value)
                }
              />
            </div>

          </div>

          {invalidPriceRange && (
            <p className="mt-2 text-sm text-red-500" role="alert">
              Minimum price cannot exceed maximum price.
            </p>
          )}

        </div>
      ) : (
        <p className="mb-6 text-sm text-gray-500">
          Select Buy or Rent to filter by price.
        </p>
      )}

      {/* Bedrooms */}
      <div className="mb-6">

        <h4 className="text-sm font-medium text-gray-700 mb-3">
          Bedrooms
        </h4>

        <div className="flex flex-wrap gap-2">

          {roomOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              aria-pressed={bedrooms === option.value}
              onClick={() =>
                onFilterChange('bedrooms', option.value)
              }
              className={cn(
                'px-4 py-2 rounded-lg text-sm font-medium transition-colors',
                bedrooms === option.value
                  ? 'bg-emerald-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              )}
            >
              {option.label}
            </button>
          ))}

        </div>

      </div>

      {/* Bathrooms */}
      <div>

        <h4 className="text-sm font-medium text-gray-700 mb-3">
          Bathrooms
        </h4>

        <div className="flex flex-wrap gap-2">

          {roomOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              aria-pressed={bathrooms === option.value}
              onClick={() =>
                onFilterChange('bathrooms', option.value)
              }
              className={cn(
                'px-4 py-2 rounded-lg text-sm font-medium transition-colors',
                bathrooms === option.value
                  ? 'bg-emerald-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              )}
            >
              {option.label}
            </button>
          ))}

        </div>

      </div>

    </div>
  )
}

export default AdvancedFilters