// Currency conversion utilities
const USD_TO_INR_RATE = 83.5 // 1 USD = 83.5 INR (approximate rate)

/**
 * Convert USD to INR
 * @param usdAmount Amount in USD
 * @returns Amount in INR
 */
export function convertToINR(usdAmount: number): number {
  return usdAmount * USD_TO_INR_RATE
}

/**
 * Format currency in Indian Rupees
 * @param amount Amount in INR
 * @returns Formatted string with ₹ symbol
 */
export function formatINR(amount: number): string {
  return `₹${amount.toFixed(2)}`
}

/**
 * Convert USD to INR and format
 * @param usdAmount Amount in USD
 * @returns Formatted INR string
 */
export function convertAndFormatINR(usdAmount: number): string {
  return formatINR(convertToINR(usdAmount))
}

/**
 * Format large numbers in Indian style (Lakhs/Crores)
 * @param amount Amount in INR
 * @returns Formatted string (e.g., "₹1.5L" or "₹2.3Cr")
 */
export function formatINRCompact(amount: number): string {
  if (amount >= 10000000) {
    // Crores
    return `₹${(amount / 10000000).toFixed(2)}Cr`
  } else if (amount >= 100000) {
    // Lakhs
    return `₹${(amount / 100000).toFixed(2)}L`
  } else if (amount >= 1000) {
    // Thousands
    return `₹${(amount / 1000).toFixed(1)}K`
  }
  return `₹${amount.toFixed(2)}`
}
