// Order Types
export type OrderStatus = 
  | "pending" 
  | "awaiting_pharmacist" 
  | "approved" 
  | "rejected" 
  | "shipped" 
  | "delivered"
  | "cancelled"

export interface Order {
  order_id: string
  customer_id?: string
  customer_name?: string
  medicine_name: string
  medicine?: string
  quantity: number
  status: OrderStatus
  total?: number
  total_amount?: number
  created_at?: string
  created_date?: string
  prescription_required?: boolean
  safety_level?: "low" | "medium" | "high"
  
  // Billing breakdown
  base_price?: number
  subtotal?: number
  tax_rate?: number
  tax_amount?: number
  discount_rate?: number
  discount_amount?: number
  
  // Fraud detection
  fraud_risk_level?: "low" | "medium" | "high"
  fraud_flags?: string[]
  
  // Refill prediction
  next_refill_date?: string
  days_until_refill?: number
  refill_recommended?: boolean
}

// Cart Types
export interface CartItem {
  medicine_name: string
  quantity: number
  price: number
  stock: number
  safety_warnings?: string
}

// Drug Interaction Types
export interface DrugInteraction {
  medicine1: string
  medicine2: string
  severity: "low" | "moderate" | "high" | "severe"
  description: string
  recommendation: string
}

export interface InteractionCheckResponse {
  has_interactions: boolean
  interactions: DrugInteraction[]
  overall_risk: "safe" | "caution" | "warning" | "danger"
  recommendation: string
}

// Medicine Search Types
export interface MedicineSearchResult {
  medicine_name: string
  response: string
  stock: number
  safety_warnings: string
  price: number
  prescription_required?: boolean
  category?: string
  dosage?: string
}

// Analytics Types
export interface RevenueAnalytics {
  daily_revenue: number
  monthly_revenue: number
  total_orders: number
}

export interface DemandForecast {
  medicine_name: string
  weekly_orders: number
  trend: "up" | "down" | "stable"
  forecast_next_week: number
}

// Stock Types
export interface StockItem {
  medicine_name: string
  stock: number
  threshold: number
  status: "ok" | "low" | "critical"
}

// Invoice Types
export interface InvoiceBreakdown {
  order_id: string
  medicine_name: string
  quantity: number
  base_price: number
  subtotal: number
  tax_rate: number
  tax_amount: number
  discount_rate: number
  discount_amount: number
  final_total: number
  created_at: string
}
