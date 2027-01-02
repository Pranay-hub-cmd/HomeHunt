import { ArrowDownUp } from 'lucide-react'

const sortOptions = [
  { label: 'Default Sorting', value: 'default' },
  { label: 'Price: Low to High', value: 'price-asc' },
  { label: 'Price: High to Low', value: 'price-desc' },
  { label: 'Area: Low to High', value: 'area-asc' },
  { label: 'Area: High to Low', value: 'area-desc' }
]

function SortDropdown({ sortBy, onSortChange, purpose }) {

  const availableOptions = sortOptions.filter((option) =>
    purpose !== 'all' || !option.value.startsWith('price')
  )

  return (
    <div className="flex items-center gap-2">

      <ArrowDownUp
        size={18}
        className="text-gray-500 shrink-0"
      />

      <select
        aria-label="Sort properties"
        value={sortBy}
        onChange={(e) => onSortChange(e.target.value)}
        className="w-full sm:w-52 h-11 px-3 border border-gray-200 rounded-lg bg-white text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-emerald-500"
      >

        {availableOptions.map((option) => (
          <option
            key={option.value}
            value={option.value}
          >
            {option.label}
          </option>
        ))}

      </select>

    </div>
  )
}

export default SortDropdown