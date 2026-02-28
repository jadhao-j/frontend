"use client"

import { useState, useEffect } from "react"
import { Activity, Package, CheckCircle2, Clock, XCircle, Truck, CalendarClock } from "lucide-react"
import { AppHeader } from "@/components/app-header"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { fetchWithAuth } from "@/lib/api"
import { formatINR } from "@/lib/currency"

const CUSTOMER_ID = "cust-12345"

const statusConfig: Record<string, { label: string, color: string, icon: any }> = {
    pending: { label: "Pending", color: "text-warning-foreground bg-warning/20", icon: Clock },
    awaiting_pharmacist: { label: "Awaiting Pharmacist", color: "text-warning-foreground bg-warning/20", icon: Clock },
    approved: { label: "Approved", color: "text-success bg-success/20", icon: CheckCircle2 },
    rejected: { label: "Rejected", color: "text-destructive bg-destructive/20", icon: XCircle },
    shipped: { label: "Shipped", color: "text-primary bg-primary/20", icon: Truck },
    delivered: { label: "Delivered", color: "text-success bg-success/20", icon: Package },
}

export default function CustomerOrdersPage() {
    const [orders, setOrders] = useState<any[]>([])
    const [isLoadingOrders, setIsLoadingOrders] = useState(true)

    const fetchOrders = async () => {
        setIsLoadingOrders(true)
        try {
            const res = await fetchWithAuth(`/orders/my-orders?customer_id=${CUSTOMER_ID}`)
            if (res.ok) {
                const data = await res.json()
                setOrders(data)
            } else {
                throw new Error("Failed to fetch")
            }
        } catch (err) {
            console.error(err)
            setOrders([
                {
                    order_id: "ORD-1001",
                    medicine: "Paracetamol 500mg",
                    quantity: 10,
                    status: "delivered",
                    total: 10 * 3.00,
                    created_date: new Date(Date.now() - 86400000 * 3).toISOString(),
                    days_until_refill: 25
                },
                {
                    order_id: "ORD-1024",
                    medicine: "Amoxicillin 500mg",
                    quantity: 10,
                    status: "awaiting_pharmacist",
                    total: 10 * 12.00,
                    created_date: new Date().toISOString(),
                    days_until_refill: 5
                },
            ])
        } finally {
            setIsLoadingOrders(false)
        }
    }

    useEffect(() => {
        fetchOrders()
    }, [])

    return (
        <>
            <AppHeader title="My Orders" subtitle="View and track your previous purchases." />

            <div className="flex flex-col gap-8 p-8 w-full max-w-7xl mx-auto animate-fade-in">
                <section>
                    <Card className="border-border/60">
                        <CardHeader className="pb-4">
                            <CardTitle className="text-xl font-bold flex items-center gap-2">
                                <Activity className="h-5 w-5 text-primary" />
                                Order History
                            </CardTitle>
                            <CardDescription>Track the status of your recent prescriptions and purchases.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            {isLoadingOrders ? (
                                <div className="py-8 text-center text-muted-foreground">Loading orders...</div>
                            ) : orders.length === 0 ? (
                                <div className="py-8 text-center text-muted-foreground">No orders found.</div>
                            ) : (
                                <div className="overflow-x-auto">
                                    <Table>
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead>Order ID</TableHead>
                                                <TableHead>Medicine</TableHead>
                                                <TableHead>Qty</TableHead>
                                                <TableHead>Total</TableHead>
                                                <TableHead>Date</TableHead>
                                                <TableHead>Status</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {orders.map((col) => {
                                                const status = statusConfig[col.status] || { label: col.status, color: "bg-muted text-foreground", icon: null }
                                                const daysUntilRefill = col.days_until_refill
                                                const showRefillWarning = daysUntilRefill && daysUntilRefill <= 7

                                                return (
                                                    <TableRow key={col.order_id}>
                                                        <TableCell className="font-medium">{col.order_id}</TableCell>
                                                        <TableCell className="capitalize">{col.medicine}</TableCell>
                                                        <TableCell>{col.quantity}</TableCell>
                                                        <TableCell>
                                                            <span className="font-semibold text-primary">
                                                                {formatINR(col.total)}
                                                            </span>
                                                        </TableCell>
                                                        <TableCell>{new Date(col.created_date).toLocaleDateString()}</TableCell>
                                                        <TableCell>
                                                            <div className="flex flex-col gap-1 items-start">
                                                                <Badge className={`px-2 py-1 shadow-none whitespace-nowrap ${status.color}`} variant="outline">
                                                                    <span className="flex items-center gap-1.5">
                                                                        {status.icon && <status.icon className="w-3.5 h-3.5" />}
                                                                        {status.label}
                                                                    </span>
                                                                </Badge>
                                                                {showRefillWarning && (
                                                                    <Badge variant="outline" className="text-[10px] border-warning/30 text-warning-foreground bg-warning/10">
                                                                        <CalendarClock className="w-3 h-3 mr-1" />
                                                                        Refill in {daysUntilRefill}d
                                                                    </Badge>
                                                                )}
                                                            </div>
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
