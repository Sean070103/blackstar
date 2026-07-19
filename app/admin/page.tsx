import { Calendar, DollarSign, Users, TrendingUp } from 'lucide-react'
import { DashboardCard } from '@/components/admin/dashboard-card'
import { BookingsTable } from '@/components/admin/bookings-table'

// Mock data
const bookings = [
  {
    id: '1',
    clientName: 'Sarah Johnson',
    eventType: 'Wedding',
    date: 'March 15, 2024',
    amount: 8500,
    status: 'confirmed' as const,
  },
  {
    id: '2',
    clientName: 'Michael Chen',
    eventType: 'Corporate Event',
    date: 'March 18, 2024',
    amount: 5200,
    status: 'pending' as const,
  },
  {
    id: '3',
    clientName: 'Emma Williams',
    eventType: 'Birthday Party',
    date: 'March 22, 2024',
    amount: 3500,
    status: 'completed' as const,
  },
  {
    id: '4',
    clientName: 'James Martinez',
    eventType: 'Product Launch',
    date: 'March 25, 2024',
    amount: 12000,
    status: 'confirmed' as const,
  },
  {
    id: '5',
    clientName: 'Lisa Anderson',
    eventType: 'Gala',
    date: 'April 5, 2024',
    amount: 15000,
    status: 'pending' as const,
  },
]

export default function AdminDashboard() {
  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back! Here&apos;s your events overview.</p>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <DashboardCard
          title="Total Bookings"
          value="24"
          icon={<Calendar size={24} />}
          trend={{ value: 12, positive: true }}
        />
        <DashboardCard
          title="Revenue (Month)"
          value="$85,500"
          icon={<DollarSign size={24} />}
          trend={{ value: 8, positive: true }}
        />
        <DashboardCard
          title="Active Clients"
          value="18"
          icon={<Users size={24} />}
          trend={{ value: 5, positive: true }}
        />
        <DashboardCard
          title="Completion Rate"
          value="94%"
          icon={<TrendingUp size={24} />}
          trend={{ value: 3, positive: true }}
        />
      </div>

      {/* Recent Bookings Section */}
      <div>
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-foreground">Recent Bookings</h2>
          <p className="text-muted-foreground text-sm">Your latest event reservations</p>
        </div>
        <BookingsTable bookings={bookings} />
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="font-semibold text-foreground mb-4">Pending Actions</h3>
          <ul className="space-y-3">
            <li className="flex items-center justify-between">
              <span className="text-sm text-foreground">Confirm Michael&apos;s booking</span>
              <span className="text-xs bg-amber-100 text-amber-700 px-2 py-1 rounded">2 days</span>
            </li>
            <li className="flex items-center justify-between">
              <span className="text-sm text-foreground">Review Lisa&apos;s contract</span>
              <span className="text-xs bg-amber-100 text-amber-700 px-2 py-1 rounded">3 days</span>
            </li>
          </ul>
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="font-semibold text-foreground mb-4">Upcoming Events</h3>
          <ul className="space-y-3">
            <li className="flex items-center justify-between">
              <span className="text-sm text-foreground">Sarah&apos;s Wedding</span>
              <span className="text-xs text-muted-foreground">March 15</span>
            </li>
            <li className="flex items-center justify-between">
              <span className="text-sm text-foreground">Corporate Event</span>
              <span className="text-xs text-muted-foreground">March 18</span>
            </li>
          </ul>
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="font-semibold text-foreground mb-4">Team Members</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-accent rounded-full"></div>
              <span className="text-sm text-foreground">You (Admin)</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-muted rounded-full"></div>
              <span className="text-sm text-foreground">Event Coordinator</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
