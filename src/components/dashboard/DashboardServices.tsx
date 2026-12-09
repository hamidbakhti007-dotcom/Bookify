import { useState } from 'react'
import { FaPenToSquare, FaPlus, FaTrashCan } from 'react-icons/fa6'
import { motion } from 'motion/react'
import type { DashboardServiceItem } from '../../types/bookify'
import { Pagination } from '../discovery/Pagination'
import { paginateItems } from '../discovery/paginationUtils'
import { formatShowingRange } from './dashboardMeta'

const SERVICES_PAGE_SIZE = 5

interface DashboardServicesProps {
  services: readonly DashboardServiceItem[]
  onOpenAdd: () => void
  onOpenEdit: (service: DashboardServiceItem) => void
  onDeleteService: (serviceId: string) => void
}

export function DashboardServices({
  services,
  onOpenAdd,
  onOpenEdit,
  onDeleteService,
}: DashboardServicesProps) {
  const [currentPage, setCurrentPage] = useState(1)

  const {
    currentPage: safePage,
    totalPages,
    pageItems: pageServices,
  } = paginateItems(services, currentPage, SERVICES_PAGE_SIZE)

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold tracking-tight text-neutral-950 sm:text-3xl">
          Services
        </h1>
        <motion.button
          type="button"
          onClick={onOpenAdd}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="brand-gradient inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold text-white shadow-sm sm:text-sm"
        >
          <FaPlus aria-hidden="true" className="size-3.5" />
          <span>Add New Service</span>
        </motion.button>
      </div>

      <div className="space-y-3">
        {pageServices.length > 0 ? (
          pageServices.map((service) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="flex flex-col gap-4 rounded-2xl border border-neutral-200 bg-white px-5 py-4 shadow-xs sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0 flex-1">
                <h2 className="text-sm font-semibold text-neutral-900 sm:text-base">
                  {service.name}
                </h2>
                <p className="mt-1 max-w-md text-xs leading-5 text-neutral-500">
                  {service.description}
                </p>
              </div>

              <div className="shrink-0 sm:w-44">
                <p className="flex items-center gap-2 text-xs text-neutral-600">
                  <span className="font-semibold text-neutral-900">
                    {service.durationMinutes} min
                  </span>
                  <span>+ {service.breakMinutes} min break</span>
                </p>
                <p className="mt-1 flex items-center gap-3 text-xs">
                  <span className="text-neutral-500">
                    {service.durationMinutes + service.breakMinutes} min total
                  </span>
                  <span className="font-semibold text-brand-700">
                    {service.priceAmount} {service.currencyLabel}
                  </span>
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => onOpenEdit(service)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-xs font-medium text-neutral-700 hover:bg-neutral-50"
                >
                  <FaPenToSquare aria-hidden="true" className="size-3.5 text-neutral-500" />
                  <span>Edit</span>
                </button>
                <button
                  type="button"
                  onClick={() => onDeleteService(service.id)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-error-200 bg-error-50 px-3 py-1.5 text-xs font-medium text-error-700 hover:bg-error-100"
                >
                  <FaTrashCan aria-hidden="true" className="size-3.5" />
                  <span>Delete</span>
                </button>
              </div>
            </motion.article>
          ))
        ) : (
          <p className="rounded-2xl border border-neutral-200 bg-white p-6 text-sm text-neutral-500">
            No services yet. Click &quot;Add New Service&quot; to create one.
          </p>
        )}
      </div>

      <div className="flex flex-col items-center justify-between gap-4 pt-2 sm:flex-row">
        <p className="text-xs text-neutral-500">
          {formatShowingRange(safePage, SERVICES_PAGE_SIZE, services.length, 'services')}
        </p>
        <Pagination
          currentPage={safePage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          ariaLabel="Dashboard services pages"
        />
      </div>
    </div>
  )
}
