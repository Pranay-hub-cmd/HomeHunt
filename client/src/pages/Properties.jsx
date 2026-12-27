import { useState } from 'react'

import PropertyPageHeader from '@/components/property/PropertyPageHeader'
import PropertyToolbar from '@/components/property/PropertyToolbar'
import PropertyGrid from '@/components/property/PropertyGrid'
import Pagination from '@/components/property/Pagination'

import { properties } from '@/data/properties'

function Properties() {

  const [search, setSearch] = useState('')
  const [purpose, setPurpose] = useState('all')
  const [propertyType, setPropertyType] = useState('all')
  const [currentPage, setCurrentPage] = useState(1)

  // Pagination Logic
  const propertiesPerPage = 3

  const totalPages = Math.ceil(
    properties.length / propertiesPerPage
  )

  const startIndex = (currentPage - 1) * propertiesPerPage

  const endIndex = startIndex + propertiesPerPage

  const paginatedProperties = properties.slice(
    startIndex,
    endIndex
  )

  // Reset Filters
  function handleResetFilters() {
    setSearch('')
    setPurpose('all')
    setPropertyType('all')
    setCurrentPage(1)
  }

  return (
    <div className="min-h-screen bg-gray-50">

      <PropertyPageHeader />

      <section className="max-w-7xl mx-auto px-6 py-8">

        <PropertyToolbar
          search={search}
          onSearchChange={setSearch}
          purpose={purpose}
          onPurposeChange={setPurpose}
          propertyType={propertyType}
          onPropertyTypeChange={setPropertyType}
        />

        {/* Property Results Count */}
        <div className="flex items-center justify-between my-6">

          <p className="text-gray-600 text-sm md:text-base">
            <span className="font-semibold text-gray-900">
              {properties.length}
            </span>
            {' '}
            {properties.length === 1
              ? 'property'
              : 'properties'} found
          </p>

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
          onPageChange={setCurrentPage}
        />

        {/* Pagination Information */}
        {properties.length > 0 && (
          <p className="mt-4 text-center text-sm text-gray-500">
            Showing {startIndex + 1}–
            {Math.min(endIndex, properties.length)}
            {' '}of {properties.length} properties
          </p>
        )}

      </section>

    </div>
  )
}

export default Properties