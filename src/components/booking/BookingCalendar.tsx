import { FaChevronLeft, FaChevronRight } from 'react-icons/fa6'

const WEEKDAYS = ['Sun', 'Mo', 'Tu', 'We', 'Th', 'Fri', 'Sat'] as const

interface CalendarCell {
  dateIso: string
  day: number
  month: number
  year: number
  isCurrentMonth: boolean
}

function toDateIso(year: number, month: number, day: number) {
  const mm = String(month + 1).padStart(2, '0')
  const dd = String(day).padStart(2, '0')
  return `${year}-${mm}-${dd}`
}

function buildCalendarGrid(year: number, month: number): CalendarCell[] {
  const firstWeekday = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const prevMonthDate = new Date(year, month, 0)
  const prevYear = prevMonthDate.getFullYear()
  const prevMonth = prevMonthDate.getMonth()
  const prevMonthDays = prevMonthDate.getDate()

  const totalCells = Math.ceil((firstWeekday + daysInMonth) / 7) * 7
  const cells: CalendarCell[] = []

  for (let index = 0; index < totalCells; index++) {
    if (index < firstWeekday) {
      const day = prevMonthDays - firstWeekday + index + 1
      cells.push({
        dateIso: toDateIso(prevYear, prevMonth, day),
        day,
        month: prevMonth,
        year: prevYear,
        isCurrentMonth: false,
      })
    } else if (index < firstWeekday + daysInMonth) {
      const day = index - firstWeekday + 1
      cells.push({
        dateIso: toDateIso(year, month, day),
        day,
        month,
        year,
        isCurrentMonth: true,
      })
    } else {
      const nextDate = new Date(year, month + 1, index - firstWeekday - daysInMonth + 1)
      const nextYear = nextDate.getFullYear()
      const nextMonth = nextDate.getMonth()
      const day = nextDate.getDate()
      cells.push({
        dateIso: toDateIso(nextYear, nextMonth, day),
        day,
        month: nextMonth,
        year: nextYear,
        isCurrentMonth: false,
      })
    }
  }

  return cells
}

interface BookingCalendarProps {
  viewYear: number
  viewMonth: number
  selectedDate: string
  onMonthChange: (year: number, month: number) => void
  onSelectDate: (dateIso: string, year: number, month: number) => void
}

export function BookingCalendar({
  viewYear,
  viewMonth,
  selectedDate,
  onMonthChange,
  onSelectDate,
}: BookingCalendarProps) {
  const monthLabel = new Intl.DateTimeFormat('en-US', {
    month: 'long',
    year: 'numeric',
  }).format(new Date(viewYear, viewMonth, 1))
  const cells = buildCalendarGrid(viewYear, viewMonth)

  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      onMonthChange(viewYear - 1, 11)
    } else {
      onMonthChange(viewYear, viewMonth - 1)
    }
  }

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      onMonthChange(viewYear + 1, 0)
    } else {
      onMonthChange(viewYear, viewMonth + 1)
    }
  }

  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-4 sm:p-5">
      <div className="flex items-center justify-between px-1">
        <button
          type="button"
          onClick={handlePrevMonth}
          aria-label="Previous month"
          className="grid size-8 place-items-center rounded-lg text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-900"
        >
          <FaChevronLeft aria-hidden="true" className="size-3" />
        </button>
        <p className="text-sm font-medium text-neutral-900">{monthLabel}</p>
        <button
          type="button"
          onClick={handleNextMonth}
          aria-label="Next month"
          className="grid size-8 place-items-center rounded-lg text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-900"
        >
          <FaChevronRight aria-hidden="true" className="size-3" />
        </button>
      </div>

      <div className="mt-4 grid grid-cols-7 gap-y-1 text-center">
        {WEEKDAYS.map((day) => (
          <span key={day} className="py-1.5 text-xs font-medium text-neutral-500">
            {day}
          </span>
        ))}
        {cells.map((cell) => {
          const isSelected = cell.dateIso === selectedDate

          return (
            <button
              key={cell.dateIso}
              type="button"
              onClick={() => onSelectDate(cell.dateIso, cell.year, cell.month)}
              aria-label={cell.dateIso}
              aria-pressed={isSelected}
              className={`mx-auto grid size-8 place-items-center rounded-lg text-xs transition-colors sm:size-9 sm:text-sm ${
                isSelected
                  ? 'bg-brand-600 font-semibold text-white shadow-sm'
                  : cell.isCurrentMonth
                    ? 'font-medium text-neutral-800 hover:bg-brand-50 hover:text-brand-700'
                    : 'text-neutral-400 hover:bg-neutral-100'
              }`}
            >
              {cell.day}
            </button>
          )
        })}
      </div>
    </div>
  )
}
