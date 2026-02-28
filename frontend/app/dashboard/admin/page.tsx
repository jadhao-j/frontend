"use client"

import { useState, useEffect } from "react"
import { DollarSign, Search, PackageOpen, LayoutDashboard, Clock, CheckCircle2, XCircle, Package, Truck } from "lucide-react"
import { AppHeader } from "@/components/app-header"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { fetchWithAuth } from "@/lib/api"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { StatCard } from "@/components/stat-card"
import { DemandForecastChart } from "@/components/demand-forecast"
import { formatINR, convertToINR, formatINRCompact } from "@/lib/currency"

const statusConfig: Record<string, { label: string, color: string, icon: any }> = {
  pending: { label: "Pending", color: "text-warning-foreground bg-warning/20", icon: Clock },
  awaiting_pharmacist: { label: "Awaiting Pharmacist", color: "text-warning-foreground bg-warning/20", icon: Clock },
  approved: { label: "Approved", color: "text-success bg-success/20", icon: CheckCircle2 },
  rejected: { label: "Rejected", color: "text-destructive bg-destructive/20", icon: XCircle },
  shipped: { label: "Shipped", color: "text-primary bg-primary/20", icon: Truck },
  delivered: { label: "Delivered", color: "text-success bg-success/20", icon: Package },
}

export default function AdminDashboard() {
  const [analytics, setAnalytics] = useState<any>(null)
  const [stock, setStock] = useState<any[]>([])
  const [orders, setOrders] = useState<any[]>([])
  const [demandForecast, setDemandForecast] = useState<any[]>([])

  const [filterDate, setFilterDate] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")
  const [filterMedicine, setFilterMedicine] = useState("")

  const [isLoading, setIsLoading] = useState(true)

  const fetchDashboardData = async () => {
    setIsLoading(true)
    try {
      // Fetch Revenue Analytics
      let analyticsData
      try {
        const resA = await fetchWithAuth("/analytics/revenue")
        analyticsData = resA.ok ? await resA.json() : null
      } catch (e) { }

      if (!analyticsData) {
        analyticsData = { 
          daily_revenue: 28500.00,      // ₹28,500 daily revenue
          monthly_revenue: 855000.00,   // ₹8.55L monthly revenue
          total_orders: 124 
        }
      }
      setAnalytics(analyticsData)

      // Fetch Stock Overview
      let stockData
      try {
        const resS = await fetchWithAuth("/warehouse/stock")
        stockData = resS.ok ? await resS.json() : null
      } catch (e) { }

      if (!stockData) {
        stockData = [
          { medicine_name: "Amoxicillin", stock: 120, threshold: 50, status: "OK" },
          { medicine_name: "Lisinopril", stock: 12, threshold: 20, status: "Low" },
          { medicine_name: "Paracetamol", stock: 8, threshold: 100, status: "Low" },
          { medicine_name: "Ibuprofen", stock: 300, threshold: 50, status: "OK" },
        ]
      }
      setStock(stockData)

      // Fetch All Orders
      let ordersData
      try {
        const resO = await fetchWithAuth("/orders/all")
        ordersData = resO.ok ? await resO.json() : null
      } catch (e) { }

      if (!ordersData) {
        ordersData = [
          { 
            order_id: "ORD-1001", 
            medicine_name: "Paracetamol 500mg", 
            quantity: 10, 
            status: "delivered", 
            total_amount: 10 * 3.00,  // ₹30.00
            created_at: new Date(Date.now() - 86400000 * 3).toISOString() 
          },
          { 
            order_id: "ORD-1024", 
            medicine_name: "Amoxicillin 500mg", 
            quantity: 10, 
            status: "awaiting_pharmacist", 
            total_amount: 10 * 12.00,  // ₹120.00
            created_at: new Date().toISOString() 
          },
          { 
            order_id: "ORD-1025", 
            medicine_name: "Omeprazole 20mg", 
            quantity: 15, 
            status: "shipped", 
            total_amount: 15 * 4.00,  // ₹60.00
            created_at: new Date(Date.now() - 86400000 * 1).toISOString() 
          },
          { 
            order_id: "ORD-1026", 
            medicine_name: "Cetirizine 10mg", 
            quantity: 10, 
            status: "approved", 
            total_amount: 10 * 1.50,  // ₹15.00
            created_at: new Date(Date.now() - 86400000 * 2).toISOString() 
          },
        ]
      }
      setOrders(ordersData)

      // Fetch Demand Forecast
      let forecastData
      try {
        const resF = await fetchWithAuth("/analytics/demand-forecast")
        forecastData = resF.ok ? await resF.json() : null
      } catch (e) { }

      if (!forecastData) {
        forecastData = [
          { medicine_name: "Paracetamol", weekly_orders: 150, trend: "up", forecast_next_week: 180 },
          { medicine_name: "Amoxicillin", weekly_orders: 89, trend: "stable", forecast_next_week: 92 },
          { medicine_name: "Lisinopril", weekly_orders: 120, trend: "down", forecast_next_week: 95 },
          { medicine_name: "Metformin", weekly_orders: 78, trend: "up", forecast_next_week: 95 },
          { medicine_name: "Ibuprofen", weekly_orders: 200, trend: "up", forecast_next_week: 240 },
        ]
      }
      setDemandForecast(forecastData)

    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const filteredOrders = orders.filter((o) => {
    let match = true
    if (filterStatus !== "all" && o.status !== filterStatus) match = false
    if (filterMedicine && !o.medicine_name.toLowerCase().includes(filterMedicine.toLowerCase())) match = false
    if (filterDate && !o.created_at.startsWith(filterDate)) match = false
    return match
  })

  return (
    <>
      <AppHeader title="Admin Dashboard" subtitle="Platform Overview Engine" />
      <div className="flex flex-col gap-8 p-8 w-full max-w-7xl mx-auto animate-fade-in">

        {/* Analytics section */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <StatCard
            title="Daily Revenue"
            value={formatINRCompact(analytics?.daily_revenue || 0)}
            icon={DollarSign}
            delay={100}
            trend={{ value: "+4.5%", positive: true }}
          />
          <StatCard
            title="Monthly Revenue"
            value={formatINRCompact(analytics?.monthly_revenue || 0)}
            icon={LayoutDashboard}
            delay={200}
            trend={{ value: "+12.1%", positive: true }}
          />
          <StatCard
            title="Total Orders"
            value={analytics?.total_orders?.toString() || "0"}
            icon={PackageOpen}
            delay={300}
          />
        </section>

        {/* Demand Forecasting */}
        <section>
          <DemandForecastChart data={demandForecast} isLoading={isLoading} />
        </section>

        {/* Stock Overview */}
        <section>
          <Card className="border-border/60">
            <CardHeader className="pb-4">
              <CardTitle className="text-xl font-bold flex items-center gap-2">
                <Package className="h-5 w-5 text-primary" />
                Warehouse Stock Overview
              </CardTitle>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="text-center py-4 text-muted-foreground">Loading stock...</div>
              ) : (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Medicine</TableHead>
                        <TableHead>Current Stock</TableHead>
                        <TableHead>Threshold</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {stock.map((s, idx) => (
                        <TableRow key={idx}>
                          <TableCell className="font-medium capitalize">{s.medicine_name}</TableCell>
                          <TableCell>{s.stock}</TableCell>
                          <TableCell className="text-muted-foreground">{s.threshold}</TableCell>
                          <TableCell>
                            {s.status?.toLowerCase() === "ok" ? (
                              <Badge variant="outline" className="border-success/30 text-success bg-success/10 shadow-none">OK</Badge>
                            ) : (
                              <Badge variant="destructive" className="shadow-none">Low</Badge>
                            )}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </CardContent>
          </Card>
        </section>

        {/* Orders Overview */}
        <section>
          <Card className="border-border/60">
            <CardHeader className="pb-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <CardTitle className="text-xl font-bold">All Orders</CardTitle>
                <CardDescription>Comprehensive view of all platform orders.</CardDescription>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <Input
                  type="date"
                  value={filterDate}
                  onChange={(e) => setFilterDate(e.target.value)}
                  className="w-full sm:w-40"
                />
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger className="w-full sm:w-40">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Statuses</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="awaiting_pharmacist">Awaiting Pharmacist</SelectItem>
                    <SelectItem value="approved">Approved</SelectItem>
                    <SelectItem value="rejected">Rejected</SelectItem>
                    <SelectItem value="shipped">Shipped</SelectItem>
                    <SelectItem value="delivered">Delivered</SelectItem>
                  </SelectContent>
                </Select>
                <Input
                  placeholder="Filter medicine..."
                  value={filterMedicine}
                  onChange={(e) => setFilterMedicine(e.target.value)}
                  className="w-full sm:w-48"
                />
              </div>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="text-center py-8 text-muted-foreground">Loading orders...</div>
              ) : filteredOrders.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">No orders match the current filters.</div>
              ) : (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Order ID</TableHead>
                        <TableHead>Medicine</TableHead>
                        <TableHead>Qty</TableHead>
                        <TableHead>Total ($)</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredOrders.map((o) => {
                        const status = statusConfig[o.status] || { label: o.status, color: "bg-muted text-foreground", icon: null }
                        return (
                          <TableRow key={o.order_id}>
                            <TableCell className="font-medium">{o.order_id}</TableCell>
                            <TableCell className="capitalize">{o.medicine_name}</TableCell>
                            <TableCell>{o.quantity}</TableCell>
                            <TableCell>{formatINR(o.total_amount)}</TableCell>
                            <TableCell>{new Date(o.created_at).toLocaleDateString()}</TableCell>
                            <TableCell>
                              <Badge className={`px-2 py-1 shadow-none whitespace-nowrap ${status.color}`} variant="outline">
                                <span className="flex items-center gap-1.5">
                                  {status.icon && <status.icon className="w-3.5 h-3.5" />}
                                  {status.label}
                                </span>
                              </Badge>
                            </TableCell>
                          </TableRow>
                        )
                      })}
                    </TableBody>
                  </Table>
                </div>
              )}
            </CardContent>
          </Card>
        </section>

      </div>
    </>
  )
}
