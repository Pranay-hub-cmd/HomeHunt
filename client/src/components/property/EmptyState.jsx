import { SearchX, RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'

function EmptyState({
  title = 'No properties found',
  description = "We couldn't find any properties matching your search. Try adjusting your search or filters.",
  onReset
}) {
  return (
    <div className="flex flex-col items-center justify-center text-center bg-white border border-gray-200 rounded-xl px-6 py-16">

      {/* Empty State Icon */}
      <div className="w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center">

        <SearchX
          size={36}
          className="text-emerald-600"
        />

      </div>

      {/* Title */}
      <h2 className="mt-6 text-xl md:text-2xl font-semibold text-gray-900">
        {title}
      </h2>

      {/* Description */}
      <p className="mt-3 text-gray-500 max-w-md leading-relaxed">
        {description}
      </p>

      {/* Reset Button */}
      {onReset && (
        <Button
          type="button"
          onClick={onReset}
          className="mt-6 bg-emerald-600 hover:bg-emerald-700 text-white"
        >
          <RotateCcw size={16} />
          Reset Filters
        </Button>
      )}

    </div>
  )
}

export default EmptyState