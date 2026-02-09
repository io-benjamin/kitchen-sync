import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import type { InventoryItem, InventoryStatus } from '@/types/database'

/**
 * Merge Tailwind CSS classes
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Format currency value
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount)
}

/**
 * Format date for display
 */
export function formatDate(date: string | Date): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(date))
}

/**
 * Calculate inventory status based on quantity and par level
 */
export function getInventoryStatus(item: InventoryItem): InventoryStatus {
  // Check if expired
  if (item.expiration_date) {
    const expirationDate = new Date(item.expiration_date)
    if (expirationDate <= new Date()) {
      return 'expired'
    }
  }

  // Check stock levels
  const ratio = item.current_quantity / item.par_level

  if (ratio <= 0.25) return 'critical'
  if (ratio <= 0.5) return 'low'
  return 'ok'
}

/**
 * Get status color class
 */
export function getStatusColor(status: InventoryStatus): string {
  switch (status) {
    case 'ok':
      return 'text-green-500 bg-green-500/10'
    case 'low':
      return 'text-yellow-500 bg-yellow-500/10'
    case 'critical':
      return 'text-orange-500 bg-orange-500/10'
    case 'expired':
      return 'text-red-500 bg-red-500/10'
  }
}

/**
 * Check if date is within X days from now
 */
export function isExpiringWithinDays(date: string | null, days: number): boolean {
  if (!date) return false
  const expirationDate = new Date(date)
  const futureDate = new Date()
  futureDate.setDate(futureDate.getDate() + days)
  return expirationDate <= futureDate && expirationDate > new Date()
}
