import { Card } from '@/components/ui'
import { cn } from '@/lib/utils'
import type { ReactNode } from 'react'

interface StatsCardProps {
  title: string
  value: string | number
  icon?: ReactNode
  trend?: {
    value: number
    isPositive: boolean
  }
  variant?: 'default' | 'warning' | 'danger' | 'success'
}

export function StatsCard({ title, value, icon, trend, variant = 'default' }: StatsCardProps) {
  const iconColors = {
    default: 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400',
    warning: 'bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-500',
    danger: 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-500',
    success: 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-500',
  }

  return (
    <Card>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</p>
          <p className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">{value}</p>
          {trend && (
            <div className="mt-2 flex items-center gap-1">
              <span
                className={cn(
                  'text-sm font-medium',
                  trend.isPositive ? 'text-green-600' : 'text-red-600'
                )}
              >
                {trend.isPositive ? '+' : '-'}{Math.abs(trend.value)}%
              </span>
              <span className="text-sm text-gray-500 dark:text-gray-400">from yesterday</span>
            </div>
          )}
        </div>
        {icon && (
          <div className={cn('flex h-12 w-12 items-center justify-center rounded-lg', iconColors[variant])}>
            {icon}
          </div>
        )}
      </div>
    </Card>
  )
}
