import { useSearchParams } from 'react-router-dom'

import PropertyPageHeader from '@/components/property/PropertyPageHeader'
import PropertyToolbar from '@/components/property/PropertyToolbar'
import PropertyGrid from '@/components/property/PropertyGrid'
import Pagination from '@/components/property/Pagination'
import SortDropdown from '@/components/property/SortDropdown'

import { filterProperties } from '@/utils/filterProperties'
import { sortProperties } from '@/utils/sortProperties'
import { properties } from '@/data/properties'

const defaultValues = {
  location: '',
  purpose: 'all',
  type: 'all',
  minPrice: '',
  maxPrice: '',
  bedrooms: 'all',
  bathrooms: 'all',
  sort: 'default',
  page: '1'
}

function getValidOption(value, options, fallback) {
  return options.includes(value) ? value : fallback
}

function getValidPrice(value) {
  if (
    value === null ||
    value.trim() === '' ||
    !Number.isFinite(Number(value)) ||
    Number(value) < 0
  ) {
    return ''
  }

  return value
}

function Properties() {

  const [searchParams, setSearchParams] = useSearchParams()

  // Read Basic Filters from URL
  const search = searchParams.get('location') || ''

  const purpose = getValidOption(
    searchParams.get('purpose'),
    ['all', 'buy', 'rent'],
    'all'
  )

  const propertyType = getValidOption(
    searchParams.get('type'),
    ['all', 'apartment', 'villa', 'house', 'plot'],
    'all'
  )

  // Read Advanced Filters from URL
  const advancedFilters = {
    minPrice: purpose === 'all'
      ? ''
      : getValidPrice(searchParams.get('minPrice')),

    maxPrice: purpose === 'all'
      ? ''
      : getValidPrice(searchParams.get('maxPrice')),

    bedrooms: getValidOption(
      searchParams.get('bedrooms'),
      ['all', '1', '2', '3', '4'],
      'all'
    ),

    bathrooms: getValidOption(
      searchParams.get('bathrooms'),
      ['all', '1', '2', '3', '4'],
      'all'
    )
  }

  // Read Sorting from URL
  const requestedSort = getValidOption(
    searchParams.get('sort'),
    [
      'default',
      'price-asc',
      'price-desc',
      'area-asc',
      'area-desc'
    ],
    'default'
  )

  const sortBy =
    purpose === 'all' && requestedSort.startsWith('price')
      ? 'default'
      : requestedSort

  // Filtering Logic
  const filteredProperties = filterProperties(properties, {
    search,
    purpose,
    propertyType,
    ...advancedFilters
  })

  // Sorting Logic
  const sortedProperties = sortProperties(
    filteredProperties,
    sortBy
  )

  // Pagination Logic
  const propertiesPerPage = 3

  const totalPages = Math.ceil(
    sortedProperties.length / propertiesPerPage
  )

  const requestedPage = Number(
    searchParams.get('page') || '1'
  )

  const validPage =
    Number.isSafeInteger(requestedPage) && requestedPage > 0
      ? requestedPage
      : 1

  const currentPage = Math.min(
    validPage,
    Math.max(totalPages, 1)
  )

  const startIndex = (currentPage - 1) * propertiesPerPage

  const endIndex = startIndex + propertiesPerPage

  const paginatedProperties = sortedProperties.slice(
    startIndex,
    endIndex
  )

  // Reusable URL Update Function
  function updateSearchParams(updates, replace = false) {

    setSearchParams(prev => {

      const params = new URLSearchParams(prev)

      Object.entries(updates).forEach(([key, value]) => {

        if (String(value) === defaultValues[key]) {
          params.delete(key)
        } else {
          params.set(key, String(value))
        }

      })

      return params

    }, { replace })

  }

  // Search Handler
  function handleSearchChange(value) {
    updateSearchParams({
      location: value,
      page: '1'
    }, true)
  }

  // Purpose Handler
  function handlePurposeChange(value) {

    updateSearchParams({
      purpose: value,
      minPrice: '',
      maxPrice: '',
      sort: sortBy.startsWith('price')
        ? 'default'
        : sortBy,
      page: '1'
    })

  }

  // Property Type Handler
  function handlePropertyTypeChange(value) {

    updateSearchParams({
      type: value,
      page: '1'
    })

  }

  // Advanced Filter Handler
  function handleAdvancedFilterChange(name, value) {

    if (
      (name === 'minPrice' || name === 'maxPrice') &&
      value !== '' &&
      (!Number.isFinite(Number(value)) || Number(value) < 0)
    ) {
      return
    }

    updateSearchParams({
      [name]: value,
      page: '1'
    }, name === 'minPrice' || name === 'maxPrice')

  }

  // Reset Advanced Filters
  function handleResetAdvancedFilters() {

    updateSearchParams({
      minPrice: '',
      maxPrice: '',
      bedrooms: 'all',
      bathrooms: 'all',
      page: '1'
    })

  }

  // Sorting Handler
  function handleSortChange(value) {

    updateSearchParams({
      sort: value,
      page: '1'
    })

  }

  // Pagination Handler
  function handlePageChange(value) {

    updateSearchParams({
      page: String(value)
    })

  }

  // Reset All Filters
  function handleResetFilters() {
    setSearchParams({})
  }

  return (
    <div className="min-h-screen bg-gray-50">

      <PropertyPageHeader />

      <section className="max-w-7xl mx-auto px-6 py-8">

        <PropertyToolbar
          search={search}
          onSearchChange={handleSearchChange}
          purpose={purpose}
          onPurposeChange={handlePurposeChange}
          propertyType={propertyType}
          onPropertyTypeChange={handlePropertyTypeChange}
          advancedFilters={advancedFilters}
          onAdvancedFilterChange={handleAdvancedFilterChange}
          onResetAdvancedFilters={handleResetAdvancedFilters}
        />

        {/* Results Count and Sorting */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 my-6">

          <p className="text-gray-600 text-sm md:text-base">

            <span className="font-semibold text-gray-900">
              {filteredProperties.length}
            </span>

            {' '}

            {filteredProperties.length === 1
              ? 'property'
              : 'properties'} found

          </p>

          <SortDropdown
            sortBy={sortBy}
            onSortChange={handleSortChange}
            purpose={purpose}
          />

        </div>

        {/* Property Listings */}
        <PropertyGrid
          properties={paginatedProperties}
          onReset={handleResetFilters}
        />

        {/* Pagination */}
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />

        {/* Pagination Information */}
        {filteredProperties.length > 0 && (
          <p className="mt-4 text-center text-sm text-gray-500">
            Showing {startIndex + 1}–
            {Math.min(endIndex, filteredProperties.length)}
            {' '}of {filteredProperties.length} properties
          </p>
        )}

      </section>

    </div>
  )
}

export default Properties