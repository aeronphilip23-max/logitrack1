"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Truck, Package, MapPin, Clock, Plus, FileText } from "lucide-react"

const activeShipments = [
  { id: "SH001", destination: "Manila", status: "In Transit", eta: "2 hours", priority: "High" },
  { id: "SH002", destination: "Quezon City", status: "Loading", eta: "4 hours", priority: "Medium" },
  { id: "SH003", destination: "Caloocan", status: "Delivered", eta: "Completed", priority: "Low" },
  { id: "SH004", destination: "Pasig", status: "Delayed", eta: "6 hours", priority: "High" },
]

const warehouseInventory = [
  { item: "Steel Beams", quantity: 1250, status: "In Stock", location: "Warehouse A" },
  { item: "Concrete Blocks", quantity: 890, status: "Low Stock", location: "Warehouse B" },
  { item: "Electrical Cables", quantity: 2100, status: "In Stock", location: "Warehouse C" },
  { item: "PVC Pipes", quantity: 45, status: "Low Stock", location: "Warehouse A" },
]

const vehiclesInTransit = [
  { id: "VH001", driver: "Juan Santos", route: "Manila-Quezon", location: "EDSA", fuel: "85%" },
  { id: "VH002", driver: "Maria Cruz", route: "Makati-Pasig", location: "C5 Road", fuel: "62%" },
  { id: "VH003", driver: "Carlos Reyes", route: "BGC-Ortigas", location: "Kalayaan Ave", fuel: "91%" },
]

const getStatusColor = (status: string) => {
  switch (status.toLowerCase()) {
    case "delivered":
    case "in stock":
      return "bg-green-100 text-green-800"
    case "in transit":
    case "loading":
      return "bg-blue-100 text-blue-800"
    case "delayed":
    case "low stock":
      return "bg-yellow-100 text-yellow-800"
    case "critical":
      return "bg-red-100 text-red-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

const getPriorityColor = (priority: string) => {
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

export function DashboardPage() {
  return (
    <div className="p-6 space-y-6">
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-slate-900 mb-2">Dashboard Overview</h2>
        <p className="text-slate-600">Welcome back! Here's what's happening with your logistics operations.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-l-4 border-l-amber-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Shipments</CardTitle>
            <Truck className="h-4 w-4 text-slate-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-amber-600">24</div>
            <p className="text-xs text-slate-600">+2 from yesterday</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-blue-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Engineering Materials</CardTitle>
            <Package className="h-4 w-4 text-slate-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">4,285</div>
            <p className="text-xs text-slate-600">+180 from last week</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Vehicles in Transit</CardTitle>
            <MapPin className="h-4 w-4 text-slate-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">12</div>
            <p className="text-xs text-slate-600">3 arriving soon</p>
          </CardContent>
        </Card>
      </div>

      {/* Active Shipments */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Truck className="h-5 w-5" />
            Active Shipments
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {activeShipments.map((shipment) => (
              <div
                key={shipment.id}
                className="flex items-center justify-between p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="font-semibold text-slate-900">{shipment.id}</div>
                  <div className="text-slate-600">{shipment.destination}</div>
                  <Badge className={getStatusColor(shipment.status)}>{shipment.status}</Badge>
                  <Badge className={getPriorityColor(shipment.priority)}>{shipment.priority}</Badge>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Clock className="h-4 w-4" />
                  ETA: {shipment.eta}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Warehouse Inventory */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Package className="h-5 w-5" />
            Engineering Materials Inventory
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {warehouseInventory.map((item, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="font-semibold text-slate-900">{item.item}</div>
                  <div className="text-slate-600">{item.location}</div>
                  <Badge className={getStatusColor(item.status)}>{item.status}</Badge>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-lg font-semibold text-slate-900">{item.quantity.toLocaleString()}</span>
                  <span className="text-sm text-slate-600">units</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Vehicles in Transit */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5" />
            Vehicles in Transit
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {vehiclesInTransit.map((vehicle) => (
              <div
                key={vehicle.id}
                className="flex items-center justify-between p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="font-semibold text-slate-900">{vehicle.id}</div>
                  <div className="text-slate-600">{vehicle.driver}</div>
                  <Badge variant="outline" className="border-slate-300">
                    {vehicle.route}
                  </Badge>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-sm text-slate-600">{vehicle.location}</div>
                  <div className="flex items-center gap-1">
                    <div className="text-sm font-medium text-slate-900">Fuel: {vehicle.fuel}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <Button className="bg-amber-500 hover:bg-amber-600 text-white">
              <Plus className="h-4 w-4 mr-2" />
              Add New Shipment
            </Button>
            <Button variant="outline" className="border-amber-500 text-amber-600 hover:bg-amber-50 bg-transparent">
              <FileText className="h-4 w-4 mr-2" />
              Generate Report
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
