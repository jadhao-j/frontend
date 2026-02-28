"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { BarChart3, TrendingUp, TrendingDown } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface DemandData {
  medicine_name: string
  weekly_orders: number
  trend: "up" | "down" | "stable"
  forecast_next_week: number
}

interface DemandForecastProps {
  data: DemandData[]
  isLoading?: boolean
}

export function DemandForecastChart({ data, isLoading }: DemandForecastProps) {
  if (isLoading) {
    return (
      <Card className="border-border/60">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-primary" />
            Demand Forecasting
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">Loading forecast data...</div>
        </CardContent>
      </Card>
    )
  }

  if (!data || data.length === 0) {
    return (
      <Card className="border-border/60">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-primary" />
            Demand Forecasting
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">No forecast data available</div>
        </CardContent>
      </Card>
    )
  }

  const maxOrders = Math.max(...data.map(d => Math.max(d.weekly_orders, d.forecast_next_week)))

  return (
    <Card className="border-border/60">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BarChart3 className="h-5 w-5 text-primary" />
          Demand Forecasting
        </CardTitle>
        <CardDescription>
          Top medications ordered this week with next week's forecast
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {data.map((item, idx) => {
            const currentPercent = (item.weekly_orders / maxOrders) * 100
            const forecastPercent = (item.forecast_next_week / maxOrders) * 100
            const change = ((item.forecast_next_week - item.weekly_orders) / item.weekly_orders) * 100
            
            return (
              <div key={idx} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-sm capitalize min-w-[150px]">
                      {item.medicine_name}
                    </span>
                    <Badge
                      variant="outline"
                      className={cn(
                        "text-[10px] gap-1",
                        item.trend === "up" && "text-success border-success/30 bg-success/10",
                        item.trend === "down" && "text-destructive border-destructive/30 bg-destructive/10",
                        item.trend === "stable" && "text-muted-foreground"
                      )}
                    >
                      {item.trend === "up" && <TrendingUp className="h-3 w-3" />}
                      {item.trend === "down" && <TrendingDown className="h-3 w-3" />}
                      {Math.abs(change).toFixed(0)}%
                    </Badge>
                  </div>
                  <div className="flex gap-6 text-xs text-muted-foreground">
                    <span>
                      This week: <span className="font-semibold text-foreground">{item.weekly_orders}</span>
                    </span>
                    <span>
                      Forecast: <span className="font-semibold text-primary">{item.forecast_next_week}</span>
                    </span>
                  </div>
                </div>
                
                {/* Dual Bar Chart */}
                <div className="flex gap-2 items-center">
                  <div className="flex-1 space-y-1">
                    {/* Current Week Bar */}
                    <div className="relative h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="absolute inset-y-0 left-0 bg-blue-500 rounded-full transition-all duration-500"
                        style={{ width: `${currentPercent}%` }}
                      />
                    </div>
                    {/* Forecast Bar */}
                    <div className="relative h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="absolute inset-y-0 left-0 bg-primary rounded-full transition-all duration-500"
                        style={{ width: `${forecastPercent}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Legend */}
        <div className="flex gap-4 mt-6 pt-4 border-t justify-center text-xs">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-blue-500" />
            <span className="text-muted-foreground">This Week</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-primary" />
            <span className="text-muted-foreground">Next Week (Forecast)</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
