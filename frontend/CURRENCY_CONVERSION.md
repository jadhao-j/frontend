# 💱 Currency Conversion - USD to INR

## Summary

All currency values in the PharmaGenie frontend have been converted from **USD ($)** to **Indian Rupees (₹)**.

---

## Conversion Rate

**1 USD = ₹83.50** (approximate market rate)

This rate is defined in `lib/currency.ts` and can be easily updated if needed.

---

## Updated Components

### 1. **Customer Dashboard**
- Medicine prices displayed in ₹
- Order totals in ₹
- Invoice amounts in ₹
- Cart totals in ₹

### 2. **Admin Dashboard**
- Daily revenue: ₹ format
- Monthly revenue: ₹ format (with Lakhs/Crores)
- Order amounts: ₹ format

### 3. **Shopping Cart**
- Item prices: ₹
- Subtotal: ₹
- Tax: ₹
- Total: ₹

### 4. **Invoice Modal**
- Base price: ₹
- Subtotal: ₹
- Tax amount: ₹
- Discount: ₹
- Final total: ₹

### 5. **Warehouse Stock**
- Unit prices: ₹
- Total stock value: ₹ (compact format with L/Cr)

---

## Format Examples

### Standard Format
- `₹835.00` - Small amounts
- `₹8,350.00` - Medium amounts

### Compact Format (Indian Style)
- `₹8.35K` - Thousands (above ₹1,000)
- `₹8.35L` - Lakhs (above ₹1,00,000)
- `₹8.35Cr` - Crores (above ₹1,00,00,000)

---

## Mock Data Examples

### Before (USD):
```typescript
{ price: 5.00, total: 10.00 }
{ daily_revenue: 1250.50, monthly_revenue: 45000.00 }
```

### After (INR):
```typescript
{ price: 417.50, total: 835.00 }  // 5.00 × 83.5 = 417.50
{ daily_revenue: 104416.75, monthly_revenue: 3757500.00 }
```

---

## Utility Functions

Located in `lib/currency.ts`:

### 1. `convertToINR(usdAmount: number)`
Converts USD to INR using the defined rate.

```typescript
convertToINR(10) // Returns 835
```

### 2. `formatINR(amount: number)`
Formats INR with ₹ symbol.

```typescript
formatINR(835) // Returns "₹835.00"
```

### 3. `convertAndFormatINR(usdAmount: number)`
Converts and formats in one step.

```typescript
convertAndFormatINR(10) // Returns "₹835.00"
```

### 4. `formatINRCompact(amount: number)`
Formats large amounts in Indian style.

```typescript
formatINRCompact(100000) // Returns "₹1.00L"
formatINRCompact(10000000) // Returns "₹1.00Cr"
```

---

## Price Comparisons

| Item | USD | INR (₹83.50 rate) |
|------|-----|-------------------|
| Paracetamol (2 tablets) | $10.00 | ₹835.00 |
| Amoxicillin | $25.50 | ₹2,129.25 |
| Lisinopril | $15.00 | ₹1,252.50 |
| Daily Revenue | $1,250.50 | ₹1.04L |
| Monthly Revenue | $45,000 | ₹37.58L |

---

## Backend Integration

### API Responses
Backend should return prices in **USD** (as before). Frontend automatically converts to INR for display.

**Option 1: Keep USD in API** (Current)
```json
{
  "price": 5.00,
  "total": 10.00
}
```
Frontend converts: `convertToINR(5.00)` → ₹417.50

**Option 2: Return INR from Backend** (Alternative)
```json
{
  "price": 417.50,
  "total": 835.00,
  "currency": "INR"
}
```
Frontend displays directly: `formatINR(417.50)` → ₹417.50

---

## Updating the Conversion Rate

To change the USD to INR rate, edit `lib/currency.ts`:

```typescript
// Current rate
const USD_TO_INR_RATE = 83.5

// Update to new rate (e.g., 84.0)
const USD_TO_INR_RATE = 84.0
```

All prices will automatically update throughout the app.

---

## Testing

### Test Scenarios:

1. **Customer Dashboard:**
   - Search medicine → See price in ₹
   - Add to cart → Verify ₹ prices
   - View orders → Check totals in ₹
   - Open invoice → All amounts in ₹

2. **Admin Dashboard:**
   - Daily revenue shows ₹1.04L (not $1,250.50)
   - Monthly revenue shows ₹37.58L (not $45,000)
   - Order totals in ₹

3. **Shopping Cart:**
   - Item prices in ₹
   - Subtotal/Tax/Total in ₹
   - Calculations correct (₹ × quantity)

4. **Warehouse:**
   - Unit prices in ₹
   - Stock value in compact format (₹X.XXL/Cr)

---

## Files Modified

1. ✅ `lib/currency.ts` - New utility file
2. ✅ `app/dashboard/customer/page.tsx`
3. ✅ `app/dashboard/admin/page.tsx`
4. ✅ `app/dashboard/warehouse/stock/page.tsx`
5. ✅ `components/invoice-modal.tsx`
6. ✅ `components/shopping-cart.tsx`

---

## Benefits

✅ **Localized for Indian Market**  
✅ **Familiar currency format for users**  
✅ **Supports Lakhs/Crores notation**  
✅ **Easy to update conversion rate**  
✅ **Centralized currency logic**  
✅ **Type-safe conversions**

---

**Status:** ✅ Complete  
**Currency:** Indian Rupee (₹)  
**Rate:** 1 USD = ₹83.50  
**Last Updated:** February 28, 2026
