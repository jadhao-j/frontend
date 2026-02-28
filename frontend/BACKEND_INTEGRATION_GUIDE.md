# 🔧 BACKEND INTEGRATION GUIDE

Quick reference for implementing the required API endpoints.

---

## 🚨 CRITICAL ENDPOINTS (Implement First)

### 1. Drug Interaction Checker

```python
@app.post("/ai/check-interactions")
async def check_interactions(request: InteractionRequest):
    """
    Check for drug interactions between multiple medicines.
    
    Request:
    {
        "medicines": ["Amoxicillin", "Methotrexate", "Lisinopril"]
    }
    
    Response:
    {
        "has_interactions": true,
        "interactions": [
            {
                "medicine1": "Amoxicillin",
                "medicine2": "Methotrexate",
                "severity": "high",  # low | moderate | high | severe
                "description": "May increase methotrexate toxicity",
                "recommendation": "Monitor blood counts closely"
            }
        ],
        "overall_risk": "warning",  # safe | caution | warning | danger
        "recommendation": "Consult physician before combining these medications"
    }
    """
    pass
```

### 2. Fraud Detection (Enhance Existing Endpoint)

```python
@app.get("/orders/pending")
async def get_pending_orders():
    """
    Add fraud detection fields to existing response.
    
    Response (Enhanced):
    [
        {
            "order_id": "ORD-123",
            "medicine": "Oxycodone",
            "quantity": 5,
            # ... existing fields ...
            
            # NEW FIELDS:
            "fraud_risk_level": "high",  # low | medium | high
            "fraud_flags": [
                "High-risk substance",
                "Unusual quantity",
                "Multiple pharmacy attempts"
            ]
        }
    ]
    """
    pass
```

**Fraud Detection Rules (Simple):**
```python
def calculate_fraud_risk(order):
    flags = []
    risk = "low"
    
    # Rule 1: High-risk medications
    HIGH_RISK_MEDS = ["oxycodone", "morphine", "fentanyl", "adderall"]
    if order.medicine.lower() in HIGH_RISK_MEDS:
        flags.append("High-risk substance")
        risk = "medium"
    
    # Rule 2: Unusual quantity
    if order.quantity > 3:
        flags.append("Unusual quantity")
        risk = "high" if risk == "medium" else "medium"
    
    # Rule 3: Multiple orders in 24h (check DB)
    recent_orders = get_customer_orders_last_24h(order.customer_id)
    if len(recent_orders) > 2:
        flags.append("Multiple orders in 24h")
        risk = "high"
    
    # Rule 4: Same medicine from multiple pharmacies
    if check_multi_pharmacy_attempts(order):
        flags.append("Multiple pharmacy attempts")
        risk = "high"
    
    return {
        "fraud_risk_level": risk,
        "fraud_flags": flags
    }
```

---

## 📊 ANALYTICS ENDPOINTS

### 3. Demand Forecasting

```python
@app.get("/analytics/demand-forecast")
async def get_demand_forecast():
    """
    Calculate demand forecast for top medicines.
    
    Response:
    [
        {
            "medicine_name": "Paracetamol",
            "weekly_orders": 150,
            "trend": "up",  # up | down | stable
            "forecast_next_week": 180
        }
    ]
    """
    # Simple implementation:
    # 1. Group orders by medicine and week
    # 2. Calculate moving average
    # 3. Apply linear regression for forecast
    pass
```

**Simple Forecast Algorithm:**
```python
def forecast_demand(medicine_name):
    # Get last 4 weeks of data
    weeks = get_weekly_orders(medicine_name, weeks=4)
    
    # Calculate trend
    if weeks[-1] > weeks[-2] * 1.1:
        trend = "up"
    elif weeks[-1] < weeks[-2] * 0.9:
        trend = "down"
    else:
        trend = "stable"
    
    # Simple moving average forecast
    forecast = sum(weeks) / len(weeks) * 1.1 if trend == "up" else 0.9
    
    return {
        "medicine_name": medicine_name,
        "weekly_orders": weeks[-1],
        "trend": trend,
        "forecast_next_week": int(forecast)
    }
```

### 4. Refill Prediction (Auto-calculated)

```python
@app.get("/orders/my-orders")
async def get_customer_orders(customer_id: str):
    """
    Add refill prediction to order response.
    
    Response (Enhanced):
    [
        {
            "order_id": "ORD-123",
            "medicine": "Metformin 500mg",
            "quantity": 30,
            # ... existing fields ...
            
            # NEW FIELDS:
            "days_until_refill": 5,
            "next_refill_date": "2026-03-05",
            "refill_recommended": true
        }
    ]
    """
    pass
```

**Refill Calculation Logic:**
```python
def calculate_refill_date(order):
    # Parse dosage from medicine name
    dosage = extract_dosage(order.medicine)  # e.g., "500mg"
    
    # Typical usage patterns (hardcoded or ML-based)
    DAILY_DOSAGE = {
        "metformin": 2,  # tablets per day
        "lisinopril": 1,
        "paracetamol": 3
    }
    
    medicine_base = order.medicine.split()[0].lower()
    daily_pills = DAILY_DOSAGE.get(medicine_base, 1)
    
    # Calculate days supply
    days_supply = order.quantity / daily_pills
    
    # Get order date
    order_date = order.created_at
    refill_date = order_date + timedelta(days=days_supply)
    days_until = (refill_date - datetime.now()).days
    
    return {
        "days_until_refill": max(0, days_until),
        "next_refill_date": refill_date.isoformat(),
        "refill_recommended": days_until <= 7
    }
```

---

## 💰 BILLING ENDPOINTS

### 5. Invoice Breakdown

```python
@app.get("/orders/invoice")
async def get_invoice(order_id: str):
    """
    Get detailed invoice breakdown.
    
    Response:
    {
        "order_id": "ORD-123",
        "medicine_name": "Paracetamol 500mg",
        "quantity": 2,
        "base_price": 5.00,
        "subtotal": 10.00,
        "tax_rate": 0.18,
        "tax_amount": 1.80,
        "discount_rate": 0.05,
        "discount_amount": 0.50,
        "final_total": 11.30,
        "created_at": "2026-02-28T10:00:00Z"
    }
    """
    pass
```

**Billing Calculation:**
```python
def calculate_invoice(order):
    # Get medicine price from database
    medicine = get_medicine(order.medicine_name)
    base_price = medicine.price
    
    # Calculate subtotal
    subtotal = base_price * order.quantity
    
    # Apply discount (if any)
    discount_rate = get_customer_discount(order.customer_id)  # e.g., 0.05 = 5%
    discount_amount = subtotal * discount_rate
    
    # Calculate tax
    tax_rate = 0.18  # 18% (configurable)
    subtotal_after_discount = subtotal - discount_amount
    tax_amount = subtotal_after_discount * tax_rate
    
    # Final total
    final_total = subtotal_after_discount + tax_amount
    
    return {
        "base_price": base_price,
        "subtotal": subtotal,
        "discount_rate": discount_rate,
        "discount_amount": discount_amount,
        "tax_rate": tax_rate,
        "tax_amount": tax_amount,
        "final_total": final_total
    }
```

---

## 🔐 SECURITY ENHANCEMENTS

### 6. Role-Based Middleware

```python
from functools import wraps
from fastapi import HTTPException

def require_role(allowed_roles: list):
    """
    Decorator to enforce role-based access.
    
    Usage:
    @app.post("/orders/pharmacist-decision")
    @require_role(["pharmacist"])
    async def approve_order():
        pass
    """
    def decorator(func):
        @wraps(func)
        async def wrapper(*args, **kwargs):
            token = get_current_token()
            user_role = decode_jwt(token).get("role")
            
            if user_role not in allowed_roles:
                raise HTTPException(
                    status_code=403,
                    detail="Insufficient permissions"
                )
            
            return await func(*args, **kwargs)
        return wrapper
    return decorator
```

**Usage Examples:**
```python
@app.post("/orders/pharmacist-decision")
@require_role(["pharmacist"])
async def pharmacist_decision():
    pass

@app.get("/analytics/revenue")
@require_role(["admin"])
async def get_revenue():
    pass

@app.post("/warehouse/update-stock")
@require_role(["warehouse", "admin"])
async def update_stock():
    pass
```

### 7. Rate Limiting

```python
from slowapi import Limiter
from slowapi.util import get_remote_address

limiter = Limiter(key_func=get_remote_address)

@app.post("/orders/create")
@limiter.limit("5/minute")  # 5 orders per minute
async def create_order():
    pass

@app.post("/ai/search")
@limiter.limit("30/minute")  # 30 searches per minute
async def ai_search():
    pass
```

---

## 📦 RESPONSE ENHANCEMENTS

### Update Existing Endpoints

**Before:**
```python
@app.get("/orders/my-orders")
async def get_orders(customer_id: str):
    return [
        {
            "order_id": "ORD-123",
            "medicine": "Paracetamol",
            "quantity": 2,
            "status": "delivered",
            "total": 10.00
        }
    ]
```

**After:**
```python
@app.get("/orders/my-orders")
async def get_orders(customer_id: str):
    orders = db.query(Order).filter_by(customer_id=customer_id).all()
    
    return [
        {
            # Existing fields
            "order_id": order.id,
            "medicine": order.medicine_name,
            "quantity": order.quantity,
            "status": order.status,
            "total": order.total_amount,
            
            # NEW: Refill prediction
            **calculate_refill_date(order),
            
            # NEW: Can be added later
            # "base_price": order.base_price,
            # "tax_amount": order.tax_amount,
            # "discount_amount": order.discount_amount,
        }
        for order in orders
    ]
```

---

## 🧪 TESTING THE INTEGRATION

### Test Drug Interactions:
```bash
curl -X POST http://localhost:8000/ai/check-interactions \
  -H "Content-Type: application/json" \
  -d '{
    "medicines": ["Amoxicillin", "Methotrexate"]
  }'
```

### Test Fraud Detection:
```bash
curl http://localhost:8000/orders/pending \
  -H "Authorization: Bearer <pharmacist_token>"
```

### Test Demand Forecast:
```bash
curl http://localhost:8000/analytics/demand-forecast \
  -H "Authorization: Bearer <admin_token>"
```

---

## 📋 IMPLEMENTATION PRIORITY

**Week 1 (Critical):**
1. ✅ Add `fraud_risk_level` and `fraud_flags` to orders
2. ✅ Implement basic fraud detection rules
3. ✅ Create `POST /ai/check-interactions` endpoint
4. ✅ Add role-based middleware

**Week 2 (Important):**
5. ✅ Add refill calculation to order responses
6. ✅ Implement billing breakdown
7. ✅ Create invoice API
8. ✅ Add rate limiting

**Week 3 (Enhancement):**
9. ✅ Create demand forecasting endpoint
10. ✅ Improve fraud detection with ML
11. ✅ Add PDF invoice generation
12. ✅ Implement n8n webhooks for low stock

---

## 🎯 SUCCESS CRITERIA

- [ ] Frontend can add multiple items to cart
- [ ] Interaction check returns warnings
- [ ] Pharmacist sees fraud risk badges
- [ ] High-risk orders show review dialog
- [ ] Customer sees refill predictions
- [ ] Invoice modal shows breakdown
- [ ] Admin sees demand forecast chart
- [ ] 403 errors display toast notifications
- [ ] Rate limiting returns 429 with retry-after

---

## 💡 QUICK WINS (Easy Implementation)

1. **Fraud Detection:** Start with simple rule-based system (30 min)
2. **Refill Calculation:** Basic math on order quantity (15 min)
3. **Invoice Breakdown:** Add tax/discount fields to response (10 min)
4. **Role Middleware:** Decorator-based access control (20 min)

---

## 📞 SUPPORT

Frontend is production-ready and waiting for these endpoints!

**Contact:** Frontend Team  
**Status:** ✅ Ready for Integration  
**Testing:** Mock data fallbacks active
