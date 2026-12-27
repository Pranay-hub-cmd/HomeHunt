import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

function Pagination({
  currentPage,
  totalPages,
  onPageChange
}) {

  if (totalPages <= 1) {
    return null
  }

  const pages = Array.from(
    { length: totalPages },
    (_, index) => index + 1
  )

  return (
    <nav
      aria-label="Property pagination"
      className="flex flex-wrap items-center justify-center gap-2 mt-10"
    >

      {/* Previous Button */}
      <Button
        type="button"
        variant="outline"
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
      >
        <ChevronLeft size={18} />
        Previous
      </Button>

      {/* Page Numbers */}
      {pages.map((page) => (
        <Button
          key={page}
          type="button"
          variant="outline"
          aria-label={`Page ${page}`}
          aria-current={currentPage === page ? 'page' : undefined}
          onClick={() => onPageChange(page)}
          className={cn(
            'w-10 h-10',
            currentPage === page &&
              'bg-emerald-600 text-white border-emerald-600 hover:bg-emerald-700 hover:text-white'
          )}
        >
          {page}
        </Button>
      ))}

      {/* Next Button */}
      <Button
        type="button"
        variant="outline"
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
      >
        Next
        <ChevronRight size={18} />
      </Button>

    </nav>
  )
}

export default Pagination