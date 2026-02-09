/**
 * KitchenSync Database Types
 * These types represent the database schema for Supabase
 */

// Restaurants
export interface Restaurant {
  id: string
  name: string
  pos_type: 'clover' | 'toast' | null
  pos_credentials: Record<string, unknown> | null
  created_at: string
}

// Inventory Items
export interface InventoryItem {
  id: string
  restaurant_id: string
  name: string
  unit: string // 'lbs', 'oz', 'each', etc.
  current_quantity: number
  par_level: number // minimum stock level
  cost_per_unit: number
  expiration_date: string | null
  category: string
}

// Menu Items
export interface MenuItem {
  id: string
  restaurant_id: string
  name: string
  price: number
  pos_item_id: string // ID from Clover/Toast
}

// Recipes (ingredient mapping)
export interface Recipe {
  id: string
  menu_item_id: string
  inventory_item_id: string
  quantity_used: number // amount of ingredient used per menu item
}

// Sales (synced from POS)
export interface Sale {
  id: string
  restaurant_id: string
  menu_item_id: string
  quantity: number
  sale_date: string
  pos_transaction_id: string
}

// Inventory status helpers
export type InventoryStatus = 'ok' | 'low' | 'critical' | 'expired'

export interface InventoryItemWithStatus extends InventoryItem {
  status: InventoryStatus
}

// Dashboard stats
export interface DashboardStats {
  lowStockCount: number
  todaySales: number
  expiringItemsCount: number
  topSeller: {
    name: string
    count: number
  } | null
}

// POS Integration types
export interface CloverWebhookPayload {
  type: string
  merchantId: string
  objectId: string
  timestamp: number
}

export interface ToastWebhookPayload {
  eventType: string
  restaurantGuid: string
  data: Record<string, unknown>
}
