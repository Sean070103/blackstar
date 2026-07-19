import { ReactNode } from 'react'

interface DashboardCardProps {
  title: string
  value: string | number
  icon: ReactNode
  trend?: {
    value: number
    positive: boolean
  }
  description?: string
}

export function DashboardCard({
  title,
  value,
  icon,
  trend,
  description,
}: DashboardCardProps) {
  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-muted-foreground text-sm font-medium mb-2">{title}</p>
          <p className="text-3xl font-semibold text-foreground mb-2">{value}</p>
          {description && <p className="text-muted-foreground text-sm">{description}</p>}
          {trend && (
            <div className="flex items-center gap-1 mt-2">
              <span className={`text-sm font-medium ${trend.positive ? 'text-green-600' : 'text-red-600'}`}>
                {trend.positive ? '+' : '-'}{Math.abs(trend.value)}%
              </span>
              <span className="text-muted-foreground text-sm">vs last month</span>
            </div>
          )}
        </div>
        <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center text-accent">
          {icon}
        </div>
      </div>
    </div>
  )
}
