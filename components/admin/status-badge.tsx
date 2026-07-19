type StatusType = 'confirmed' | 'pending' | 'completed' | 'cancelled'

interface StatusBadgeProps {
  status: StatusType
  label?: string
}

const statusConfig: Record<StatusType, { bg: string; text: string; label: string }> = {
  confirmed: {
    bg: 'bg-accent/10',
    text: 'text-accent',
    label: 'Confirmed',
  },
  pending: {
    bg: 'bg-amber-100',
    text: 'text-amber-700',
    label: 'Pending',
  },
  completed: {
    bg: 'bg-green-100',
    text: 'text-green-700',
    label: 'Completed',
  },
  cancelled: {
    bg: 'bg-red-100',
    text: 'text-red-700',
    label: 'Cancelled',
  },
}

export function StatusBadge({ status, label }: StatusBadgeProps) {
  const config = statusConfig[status]
  const displayLabel = label || config.label

  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${config.bg} ${config.text}`}>
      {displayLabel}
    </span>
  )
}
