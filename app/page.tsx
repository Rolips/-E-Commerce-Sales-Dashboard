"use client"

import { useState } from "react"
import { CalendarDays, DollarSign, Package, ShoppingCart, TrendingUp, Users } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Progress } from "@/components/ui/progress"

// Mock data for the dashboard
const kpiData = {
  totalRevenue: 2847392,
  totalOrders: 12847,
  totalCustomers: 8934,
  conversionRate: 3.2,
  avgOrderValue: 221.54,
  returnRate: 2.8
}

const salesTrendData = [
  { month: "Jan", revenue: 245000, orders: 1200, customers: 890 },
  { month: "Feb", revenue: 267000, orders: 1350, customers: 920 },
  { month: "Mar", revenue: 298000, orders: 1480, customers: 1050 },
  { month: "Apr", revenue: 312000, orders: 1520, customers: 1120 },
  { month: "May", revenue: 289000, orders: 1420, customers: 980 },
  { month: "Jun", revenue: 334000, orders: 1680, customers: 1200 },
  { month: "Jul", revenue: 356000, orders: 1750, customers: 1280 },
  { month: "Aug", revenue: 342000, orders: 1690, customers: 1150 },
  { month: "Sep", revenue: 378000, orders: 1820, customers: 1340 },
  { month: "Oct", revenue: 395000, orders: 1920, customers: 1420 },
  { month: "Nov", revenue: 412000, orders: 2010, customers: 1480 },
  { month: "Dec", revenue: 418000, orders: 2005, customers: 1494 }
]

const topProducts = [
  { name: "Wireless Headphones Pro", revenue: 156780, units: 892, growth: 12.5 },
  { name: "Smart Fitness Watch", revenue: 134560, units: 743, growth: 8.3 },
  { name: "Premium Coffee Maker", revenue: 98340, units: 421, growth: -2.1 },
  { name: "Bluetooth Speaker", revenue: 87650, units: 654, growth: 15.7 },
  { name: "Gaming Keyboard", revenue: 76890, units: 567, growth: 6.9 }
]

const customerSegments = [
  { segment: "Premium", customers: 1247, revenue: 892340, avgSpend: 715.82, color: "bg-blue-500" },
  { segment: "Regular", customers: 4567, revenue: 1234560, avgSpend: 270.45, color: "bg-green-500" },
  { segment: "Occasional", customers: 2890, revenue: 567890, avgSpend: 196.50, color: "bg-yellow-500" },
  { segment: "New", customers: 230, revenue: 152602, avgSpend: 663.49, color: "bg-purple-500" }
]

const geographicData = [
  { region: "North America", revenue: 1245680, orders: 5234, growth: 8.7 },
  { region: "Europe", revenue: 892340, orders: 3890, growth: 12.3 },
  { region: "Asia Pacific", revenue: 567890, orders: 2456, growth: 15.8 },
  { region: "Latin America", revenue: 141482, orders: 1267, growth: 6.2 }
]

export default function EcommerceDashboard() {
  const [timeRange, setTimeRange] = useState("12m")
  const [selectedMetric, setSelectedMetric] = useState("revenue")

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value)
  }

  const formatNumber = (value: number) => {
    return new Intl.NumberFormat('en-US').format(value)
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">E-Commerce Analytics Dashboard</h1>
            <p className="text-muted-foreground">
              Comprehensive insights into sales performance, customer behavior, and product analytics
            </p>
          </div>
          <div className="flex gap-2">
            <Select value={timeRange} onValueChange={setTimeRange}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7d">Last 7 days</SelectItem>
                <SelectItem value="30d">Last 30 days</SelectItem>
                <SelectItem value="3m">Last 3 months</SelectItem>
                <SelectItem value="12m">Last 12 months</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline">
              <CalendarDays className="mr-2 h-4 w-4" />
              Export Report
            </Button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(kpiData.totalRevenue)}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">+12.5%</span> from last period
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
              <ShoppingCart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatNumber(kpiData.totalOrders)}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">+8.3%</span> from last period
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Customers</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatNumber(kpiData.totalCustomers)}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">+15.2%</span> from last period
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Conversion Rate</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{kpiData.conversionRate}%</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">+0.4%</span> from last period
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg Order Value</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(kpiData.avgOrderValue)}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">+3.7%</span> from last period
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Return Rate</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{kpiData.returnRate}%</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-red-600">+0.2%</span> from last period
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="overview" className="space-y-4">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="products">Products</TabsTrigger>
            <TabsTrigger value="customers">Customers</TabsTrigger>
            <TabsTrigger value="geography">Geography</TabsTrigger>
            <TabsTrigger value="insights">Insights</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Sales Trend</CardTitle>
                  <CardDescription>Monthly revenue and order trends</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between text-sm">
                      <span>Peak Month: December</span>
                      <span className="font-medium">{formatCurrency(418000)}</span>
                    </div>
                    <div className="space-y-2">
                      {salesTrendData.slice(-6).map((item, index) => (
                        <div key={item.month} className="flex items-center justify-between">
                          <span className="text-sm">{item.month}</span>
                          <div className="flex items-center gap-2">
                            <Progress 
                              value={(item.revenue / 450000) * 100} 
                              className="w-20" 
                            />
                            <span className="text-sm font-medium w-16 text-right">
                              {formatCurrency(item.revenue)}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Customer Growth</CardTitle>
                  <CardDescription>New vs returning customers</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">New Customers</span>
                      <div className="flex items-center gap-2">
                        <Progress value={68} className="w-20" />
                        <span className="text-sm font-medium">68%</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Returning Customers</span>
                      <div className="flex items-center gap-2">
                        <Progress value={32} className="w-20" />
                        <span className="text-sm font-medium">32%</span>
                      </div>
                    </div>
                    <div className="pt-4 border-t">
                      <div className="text-2xl font-bold">6,078</div>
                      <p className="text-sm text-muted-foreground">New customers this month</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="products" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Top Performing Products</CardTitle>
                  <CardDescription>Products ranked by revenue</CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Product</TableHead>
                        <TableHead>Revenue</TableHead>
                        <TableHead>Units</TableHead>
                        <TableHead>Growth</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {topProducts.map((product, index) => (
                        <TableRow key={index}>
                          <TableCell className="font-medium">{product.name}</TableCell>
                          <TableCell>{formatCurrency(product.revenue)}</TableCell>
                          <TableCell>{formatNumber(product.units)}</TableCell>
                          <TableCell>
                            <Badge variant={product.growth > 0 ? "default" : "destructive"}>
                              {product.growth > 0 ? "+" : ""}{product.growth}%
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Product Categories</CardTitle>
                  <CardDescription>Revenue distribution by category</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Electronics</span>
                      <div className="flex items-center gap-2">
                        <Progress value={45} className="w-20" />
                        <span className="text-sm font-medium">45%</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Home & Garden</span>
                      <div className="flex items-center gap-2">
                        <Progress value={28} className="w-20" />
                        <span className="text-sm font-medium">28%</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Fashion</span>
                      <div className="flex items-center gap-2">
                        <Progress value={18} className="w-20" />
                        <span className="text-sm font-medium">18%</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Sports & Outdoors</span>
                      <div className="flex items-center gap-2">
                        <Progress value={9} className="w-20" />
                        <span className="text-sm font-medium">9%</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="customers" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Customer Segments</CardTitle>
                  <CardDescription>Customer distribution by spending behavior</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {customerSegments.map((segment, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className={`w-3 h-3 rounded-full ${segment.color}`} />
                          <div>
                            <div className="font-medium">{segment.segment}</div>
                            <div className="text-sm text-muted-foreground">
                              {formatNumber(segment.customers)} customers
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-medium">{formatCurrency(segment.revenue)}</div>
                          <div className="text-sm text-muted-foreground">
                            Avg: {formatCurrency(segment.avgSpend)}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Customer Lifetime Value</CardTitle>
                  <CardDescription>CLV distribution and trends</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center">
                      <div className="text-3xl font-bold">{formatCurrency(847)}</div>
                      <p className="text-sm text-muted-foreground">Average Customer Lifetime Value</p>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm">High Value (${">"}1000)</span>
                        <span className="text-sm font-medium">23%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Medium Value ($500-$1000)</span>
                        <span className="text-sm font-medium">41%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">Low Value ({"<"}$500)</span>
                        <span className="text-sm font-medium">36%</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="geography" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Geographic Performance</CardTitle>
                <CardDescription>Sales performance by region</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Region</TableHead>
                      <TableHead>Revenue</TableHead>
                      <TableHead>Orders</TableHead>
                      <TableHead>Growth Rate</TableHead>
                      <TableHead>Market Share</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {geographicData.map((region, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{region.region}</TableCell>
                        <TableCell>{formatCurrency(region.revenue)}</TableCell>
                        <TableCell>{formatNumber(region.orders)}</TableCell>
                        <TableCell>
                          <Badge variant="default">+{region.growth}%</Badge>
                        </TableCell>
                        <TableCell>
                          <Progress 
                            value={(region.revenue / 2847392) * 100} 
                            className="w-20" 
                          />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="insights" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Key Insights</CardTitle>
                  <CardDescription>Data-driven observations and trends</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                    <h4 className="font-medium text-blue-900">Revenue Growth</h4>
                    <p className="text-sm text-blue-700 mt-1">
                      Revenue has grown consistently over the past 12 months, with a 12.5% increase. 
                      December showed the highest performance with $418K in revenue.
                    </p>
                  </div>
                  <div className="p-4 bg-green-50 rounded-lg border-l-4 border-green-500">
                    <h4 className="font-medium text-green-900">Customer Acquisition</h4>
                    <p className="text-sm text-green-700 mt-1">
                      New customer acquisition is strong at 68% of total customers, indicating 
                      effective marketing and brand awareness campaigns.
                    </p>
                  </div>
                  <div className="p-4 bg-yellow-50 rounded-lg border-l-4 border-yellow-500">
                    <h4 className="font-medium text-yellow-900">Product Performance</h4>
                    <p className="text-sm text-yellow-700 mt-1">
                      Electronics category dominates with 45% of revenue. Wireless Headphones Pro 
                      is the top performer with 12.5% growth.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Recommendations</CardTitle>
                  <CardDescription>Strategic actions based on data analysis</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-medium">1. Focus on Premium Coffee Maker</h4>
                    <p className="text-sm text-muted-foreground mt-1">
                      This product shows -2.1% growth. Consider promotional campaigns or 
                      product improvements to boost performance.
                    </p>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-medium">2. Expand in Asia Pacific</h4>
                    <p className="text-sm text-muted-foreground mt-1">
                      15.8% growth rate in APAC suggests strong market potential. 
                      Consider increasing marketing investment in this region.
                    </p>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-medium">3. Improve Return Rate</h4>
                    <p className="text-sm text-muted-foreground mt-1">
                      Return rate increased by 0.2%. Investigate quality issues and 
                      improve product descriptions to reduce returns.
                    </p>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-medium">4. Customer Retention Program</h4>
                    <p className="text-sm text-muted-foreground mt-1">
                      With 32% returning customers, implement loyalty programs to 
                      increase repeat purchases and customer lifetime value.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
