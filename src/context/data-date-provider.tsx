import { createContext, useContext, useState, ReactNode } from 'react'

// Mock data - in real app, fetch available dates from backend
const recentBusinessDays = [
  new Date('2025-12-03'),
  new Date('2025-12-02'),
  new Date('2025-12-01'),
  new Date('2025-11-28'),
  new Date('2025-11-27'),
  new Date('2025-11-26'),
  new Date('2025-11-25'),
  new Date('2025-11-24'),
  new Date('2025-11-21'),
  new Date('2025-11-20'),
]

const monthEnds = [
  new Date('2025-11-30'),
  new Date('2025-10-31'),
  new Date('2025-09-30'),
  new Date('2025-08-31'),
]

export const availableDates = {
  recentBusinessDays,
  monthEnds,
}

interface DataDateContextType {
  selectedDate: Date
  setSelectedDate: (date: Date) => void
  availableDates: typeof availableDates
}

const DataDateContext = createContext<DataDateContextType | null>(null)

export function DataDateProvider({ children }: { children: ReactNode }) {
  const [selectedDate, setSelectedDate] = useState(recentBusinessDays[0])

  return (
    <DataDateContext value={{ selectedDate, setSelectedDate, availableDates }}>
      {children}
    </DataDateContext>
  )
}

export function useDataDate() {
  const context = useContext(DataDateContext)
  if (!context) {
    throw new Error('useDataDate must be used within DataDateProvider')
  }
  return context
}
