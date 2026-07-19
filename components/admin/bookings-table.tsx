'use client'

import { StatusBadge } from './status-badge'
import { ChevronRight } from 'lucide-react'

interface Booking {
  id: string
  clientName: string
  eventType: string
  date: string
  amount: number
  status: 'confirmed' | 'pending' | 'completed' | 'cancelled'
}

interface BookingsTableProps {
  bookings: Booking[]
}

export function BookingsTable({ bookings }: BookingsTableProps) {
  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      <table className="w-full">
        <thead>
          <tr className="border-b border-border bg-muted/30">
            <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Client</th>
            <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Event Type</th>
            <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Date</th>
            <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Amount</th>
            <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Status</th>
            <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">Action</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((booking) => (
            <tr key={booking.id} className="border-b border-border hover:bg-muted/20 transition-colors">
              <td className="px-6 py-4 text-sm font-medium text-foreground">{booking.clientName}</td>
              <td className="px-6 py-4 text-sm text-foreground">{booking.eventType}</td>
              <td className="px-6 py-4 text-sm text-muted-foreground">{booking.date}</td>
              <td className="px-6 py-4 text-sm font-semibold text-foreground">${booking.amount.toLocaleString()}</td>
              <td className="px-6 py-4 text-sm">
                <StatusBadge status={booking.status} />
              </td>
              <td className="px-6 py-4 text-center">
                <button className="inline-flex items-center justify-center p-1 hover:bg-muted rounded transition-colors">
                  <ChevronRight size={18} className="text-muted-foreground" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
