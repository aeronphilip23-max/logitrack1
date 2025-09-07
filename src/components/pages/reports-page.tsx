"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Download,
  Calendar,
  Truck,
  Package,
  Clock,
  MapPin,
  AlertTriangle,
} from "lucide-react"

const reportData = {
  overview: {
    totalShipments: 1247,
    avgDeliveryTime: 2.4,
    onTimeDelivery: 94.2,
  },
  monthlyTrends: [
    { month: "Jan", shipments: 98, deliveryTime: 2.6 },
    { month: "Feb", shipments: 112, deliveryTime: 2.3 },
    { month: "Mar", shipments: 127, deliveryTime: 2.1 },
    { month: "Apr", shipments: 134, deliveryTime: 2.4 },
    { month: "May", shipments: 145, deliveryTime: 2.2 },
    { month: "Jun", shipments: 156, deliveryTime: 2.5 },
  ],
  delayedShipments: [
    { id: "SH089", route: "Manila → Baguio City", delay: "4.2 hours", reason: "Traffic congestion", priority: "High" },
    {
      id: "SH124",
      route: "Calamba → Batangas City",
      delay: "2.1 hours",
      reason: "Vehicle breakdown",
      priority: "Medium",
    },
    {
      id: "SH156",
      route: "San Fernando → Angeles City",
      delay: "1.8 hours",
      reason: "Weather conditions",
      priority: "High",
    },
    { id: "SH203", route: "Antipolo → Quezon City", delay: "3.5 hours", reason: "Road construction", priority: "Low" },
    {
      id: "SH234",
      route: "Tarlac City → Cabanatuan",
      delay: "2.9 hours",
      reason: "Loading delays",
      priority: "Medium",
    },
  ],
  materialsBeingDelivered: [
    { material: "Steel Beams", quantity: "2,500 kg", destination: "Quezon City", eta: "2 hours", status: "In Transit" },
    {
      material: "Concrete Blocks",
      quantity: "1,800 kg",
      destination: "Baguio City",
      eta: "4 hours",
      status: "Loading",
    },
    {
      material: "Electrical Cables",
      quantity: "3,200 kg",
      destination: "Batangas City",
      eta: "Completed",
      status: "Delivered",
    },
    { material: "PVC Pipes", quantity: "4,100 kg", destination: "Angeles City", eta: "6 hours", status: "Delayed" },
    {
      material: "Construction Tools",
      quantity: "900 kg",
      destination: "Lipa City",
      eta: "Tomorrow",
      status: "Scheduled",
    },
  ],
}

const getDelayColor = (priority: string) => {
  switch (priority.toLowerCase()) {
    case "high":
      return "bg-red-100 text-red-800"
    case "medium":
      return "bg-yellow-100 text-yellow-800"
    case "low":
      return "bg-green-100 text-green-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

const getStatusColor = (status: string) => {
  switch (status.toLowerCase()) {
    case "delivered":
      return "bg-green-100 text-green-800"
    case "in transit":
      return "bg-blue-100 text-blue-800"
    case "loading":
      return "bg-amber-100 text-amber-800"
    case "scheduled":
      return "bg-purple-100 text-purple-800"
    case "delayed":
      return "bg-red-100 text-red-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

export function ReportsPage() {
  const [timeRange, setTimeRange] = useState("6months")
  const [reportType, setReportType] = useState("overview")

  const handleReportClick = (reportName: string) => {
    alert(`Generating ${reportName} report...`)
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 mb-2">Reports & Analytics</h2>
          <p className="text-slate-600">Comprehensive insights into your logistics operations</p>
        </div>
        <div className="flex gap-3">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1month">Last Month</SelectItem>
              <SelectItem value="3months">Last 3 Months</SelectItem>
              <SelectItem value="6months">Last 6 Months</SelectItem>
              <SelectItem value="1year">Last Year</SelectItem>
            </SelectContent>
          </Select>
          <Button
            className="bg-amber-600 hover:bg-amber-700 text-white"
            onClick={() => handleReportClick("Full Analytics")}
          >
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-l-4 border-l-blue-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Shipments</CardTitle>
            <Truck className="h-4 w-4 text-slate-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              {reportData.overview.totalShipments.toLocaleString()}
            </div>
            <div className="flex items-center text-xs text-green-600">
              <TrendingUp className="h-3 w-3 mr-1" />
              +12% from last period
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-amber-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Delivery Time</CardTitle>
            <Clock className="h-4 w-4 text-slate-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-amber-600">{reportData.overview.avgDeliveryTime} days</div>
            <div className="flex items-center text-xs text-red-600">
              <TrendingDown className="h-3 w-3 mr-1" />
              +0.2 days from last period
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">On-Time Delivery</CardTitle>
            <MapPin className="h-4 w-4 text-slate-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">{reportData.overview.onTimeDelivery}%</div>
            <div className="flex items-center text-xs text-green-600">
              <TrendingUp className="h-3 w-3 mr-1" />
              +2.1% from last period
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Monthly Trends Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            Monthly Performance Trends
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {reportData.monthlyTrends.map((month, index) => (
              <div
                key={month.month}
                className="flex items-center justify-between p-4 border border-slate-200 rounded-lg"
              >
                <div className="flex items-center gap-6">
                  <div className="font-semibold text-slate-900 w-12">{month.month}</div>
                  <div className="flex items-center gap-4">
                    <div className="text-center">
                      <div className="text-sm text-slate-600">Shipments</div>
                      <div className="font-semibold text-blue-600">{month.shipments}</div>
                    </div>
                    <div className="text-center">
                      <div className="text-sm text-slate-600">Avg Delivery</div>
                      <div className="font-semibold text-amber-600">{month.deliveryTime} days</div>
                    </div>
                  </div>
                </div>
                <div className="w-32 bg-slate-200 rounded-full h-2">
                  <div
                    className="bg-amber-600 h-2 rounded-full"
                    style={{ width: `${(month.shipments / 160) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5" />
              Delayed Shipments
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {reportData.delayedShipments.map((shipment, index) => (
                <div key={index} className="flex items-center justify-between p-3 border border-slate-200 rounded-lg">
                  <div className="flex-1">
                    <div className="font-medium text-slate-900">{shipment.id}</div>
                    <div className="text-sm text-slate-600">{shipment.route}</div>
                    <div className="text-sm text-slate-500">Reason: {shipment.reason}</div>
                  </div>
                  <div className="text-right flex flex-col gap-2">
                    <div className="font-semibold text-red-600">{shipment.delay}</div>
                    <Badge className={getDelayColor(shipment.priority)}>{shipment.priority}</Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="h-5 w-5" />
              Materials Being Delivered
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {reportData.materialsBeingDelivered.map((material, index) => (
                <div key={index} className="flex items-center justify-between p-3 border border-slate-200 rounded-lg">
                  <div className="flex items-center gap-4">
                    <div>
                      <div className="font-medium text-slate-900">{material.material}</div>
                      <div className="text-sm text-slate-600">
                        {material.quantity} → {material.destination}
                      </div>
                    </div>
                    <Badge className={getStatusColor(material.status)}>{material.status}</Badge>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-slate-600">ETA: {material.eta}</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Available Reports</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button
              variant="outline"
              className="h-20 flex flex-col items-center justify-center gap-2 bg-transparent hover:bg-amber-50 hover:border-amber-500"
              onClick={() => handleReportClick("Shipment Analysis")}
            >
              <Truck className="h-6 w-6" />
              <span>Shipment Analysis</span>
            </Button>
            <Button
              variant="outline"
              className="h-20 flex flex-col items-center justify-center gap-2 bg-transparent hover:bg-amber-50 hover:border-amber-500"
              onClick={() => handleReportClick("Inventory Report")}
            >
              <Package className="h-6 w-6" />
              <span>Inventory Report</span>
            </Button>
            <Button
              variant="outline"
              className="h-20 flex flex-col items-center justify-center gap-2 bg-transparent hover:bg-amber-50 hover:border-amber-500"
              onClick={() => handleReportClick("Delayed Shipments")}
            >
              <AlertTriangle className="h-6 w-6" />
              <span>Delayed Shipments</span>
            </Button>
            <Button
              variant="outline"
              className="h-20 flex flex-col items-center justify-center gap-2 bg-transparent hover:bg-amber-50 hover:border-amber-500"
              onClick={() => handleReportClick("Materials Tracking")}
            >
              <MapPin className="h-6 w-6" />
              <span>Materials Tracking</span>
            </Button>
            <Button
              variant="outline"
              className="h-20 flex flex-col items-center justify-center gap-2 bg-transparent hover:bg-amber-50 hover:border-amber-500"
              onClick={() => handleReportClick("Custom Reports")}
            >
              <Calendar className="h-6 w-6" />
              <span>Custom Reports</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
