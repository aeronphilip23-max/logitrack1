"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Truck, Search, Plus, MapPin, Clock, Package, Eye, Edit, MoreHorizontal, X } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

const shipments = [
  {
    id: "SH001",
    destination: "Quezon City, Metro Manila",
    origin: "Manila, Metro Manila",
    status: "In Transit",
    eta: "2 hours",
    priority: "High",
    driver: "Juan Santos",
    vehicle: "VH001",
    cargo: "Steel Beams",
    weight: "2,500 kg",
    created: "2024-01-15",
  },
  {
    id: "SH002",
    destination: "Baguio City, Benguet",
    origin: "San Fernando, Pampanga",
    status: "Loading",
    eta: "4 hours",
    priority: "Medium",
    driver: "Maria Cruz",
    vehicle: "VH002",
    cargo: "Concrete Blocks",
    weight: "1,800 kg",
    created: "2024-01-15",
  },
  {
    id: "SH003",
    destination: "Batangas City, Batangas",
    origin: "Calamba, Laguna",
    status: "Delivered",
    eta: "Completed",
    priority: "Low",
    driver: "Roberto Dela Cruz",
    vehicle: "VH003",
    cargo: "Electrical Wires",
    weight: "3,200 kg",
    created: "2024-01-14",
  },
  {
    id: "SH004",
    destination: "Angeles City, Pampanga",
    origin: "Tarlac City, Tarlac",
    status: "Delayed",
    eta: "6 hours",
    priority: "High",
    driver: "Ana Reyes",
    vehicle: "VH004",
    cargo: "PVC Pipes",
    weight: "4,100 kg",
    created: "2024-01-14",
  },
  {
    id: "SH005",
    destination: "Lipa City, Batangas",
    origin: "Antipolo, Rizal",
    status: "Scheduled",
    eta: "Tomorrow",
    priority: "Medium",
    driver: "Carlos Mendoza",
    vehicle: "VH005",
    cargo: "Construction Tools",
    weight: "900 kg",
    created: "2024-01-15",
  },
]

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

const AddShipmentModal = ({
  isOpen,
  onClose,
  onAdd,
}: { isOpen: boolean; onClose: () => void; onAdd: (shipment: any) => void }) => {
  const [formData, setFormData] = useState({
    origin: "",
    destination: "",
    cargo: "",
    weight: "",
    driver: "",
    vehicle: "",
    priority: "Medium",
    scheduledDate: "",
  })

  const luzonCities = [
    "Manila, Metro Manila",
    "Quezon City, Metro Manila",
    "Caloocan, Metro Manila",
    "Las Piñas, Metro Manila",
    "Makati, Metro Manila",
    "Pasig, Metro Manila",
    "Taguig, Metro Manila",
    "Marikina, Metro Manila",
    "Parañaque, Metro Manila",
    "Valenzuela, Metro Manila",
    "Baguio City, Benguet",
    "San Fernando, Pampanga",
    "Angeles City, Pampanga",
    "Tarlac City, Tarlac",
    "Cabanatuan, Nueva Ecija",
    "Batangas City, Batangas",
    "Lipa City, Batangas",
    "Calamba, Laguna",
    "Santa Rosa, Laguna",
    "Antipolo, Rizal",
    "Lucena City, Quezon",
  ]

  const engineeringMaterials = [
    "Steel Beams",
    "Concrete Blocks",
    "Electrical Wires",
    "PVC Pipes",
    "Construction Tools",
    "Cement Bags",
    "Rebar Steel",
    "Electrical Conduits",
    "Plumbing Fixtures",
    "Roofing Materials",
  ]

  const drivers = [
    "Juan Santos",
    "Maria Cruz",
    "Roberto Dela Cruz",
    "Ana Reyes",
    "Carlos Mendoza",
    "Jose Garcia",
    "Elena Villanueva",
    "Miguel Torres",
  ]

  const vehicles = ["VH001", "VH002", "VH003", "VH004", "VH005", "VH006", "VH007", "VH008"]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const newShipment = {
      id: `SH${String(Math.floor(Math.random() * 1000)).padStart(3, "0")}`,
      ...formData,
      status: "Scheduled",
      eta: "Pending",
      created: new Date().toISOString().split("T")[0],
    }
    onAdd(newShipment)
    setFormData({
      origin: "",
      destination: "",
      cargo: "",
      weight: "",
      driver: "",
      vehicle: "",
      priority: "Medium",
      scheduledDate: "",
    })
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b">
          <h3 className="text-lg font-semibold">Add New Shipment</h3>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Origin</label>
              <Select
                value={formData.origin}
                onValueChange={(value) => setFormData((prev) => ({ ...prev, origin: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select origin city" />
                </SelectTrigger>
                <SelectContent>
                  {luzonCities.map((city) => (
                    <SelectItem key={city} value={city}>
                      {city}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Destination</label>
              <Select
                value={formData.destination}
                onValueChange={(value) => setFormData((prev) => ({ ...prev, destination: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select destination city" />
                </SelectTrigger>
                <SelectContent>
                  {luzonCities.map((city) => (
                    <SelectItem key={city} value={city}>
                      {city}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Cargo/Materials</label>
              <Select
                value={formData.cargo}
                onValueChange={(value) => setFormData((prev) => ({ ...prev, cargo: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select engineering material" />
                </SelectTrigger>
                <SelectContent>
                  {engineeringMaterials.map((material) => (
                    <SelectItem key={material} value={material}>
                      {material}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Weight (kg)</label>
              <Input
                type="text"
                placeholder="e.g., 2,500"
                value={formData.weight}
                onChange={(e) => setFormData((prev) => ({ ...prev, weight: e.target.value }))}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Driver</label>
              <Select
                value={formData.driver}
                onValueChange={(value) => setFormData((prev) => ({ ...prev, driver: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select driver" />
                </SelectTrigger>
                <SelectContent>
                  {drivers.map((driver) => (
                    <SelectItem key={driver} value={driver}>
                      {driver}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Vehicle</label>
              <Select
                value={formData.vehicle}
                onValueChange={(value) => setFormData((prev) => ({ ...prev, vehicle: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select vehicle" />
                </SelectTrigger>
                <SelectContent>
                  {vehicles.map((vehicle) => (
                    <SelectItem key={vehicle} value={vehicle}>
                      {vehicle}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Priority</label>
              <Select
                value={formData.priority}
                onValueChange={(value) => setFormData((prev) => ({ ...prev, priority: value }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="High">High</SelectItem>
                  <SelectItem value="Medium">Medium</SelectItem>
                  <SelectItem value="Low">Low</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Scheduled Date</label>
              <Input
                type="date"
                value={formData.scheduledDate}
                onChange={(e) => setFormData((prev) => ({ ...prev, scheduledDate: e.target.value }))}
                required
              />
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="submit" className="bg-amber-600 hover:bg-amber-700 text-white">
              Create Shipment
            </Button>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}

export function ShipmentsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [showAddModal, setShowAddModal] = useState(false)
  const [shipmentsList, setShipmentsList] = useState(shipments)

  const handleAddShipment = (newShipment: any) => {
    setShipmentsList((prev) => [newShipment, ...prev])
  }

  const filteredShipments = shipmentsList.filter((shipment) => {
    const matchesSearch =
      shipment.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      shipment.destination.toLowerCase().includes(searchTerm.toLowerCase()) ||
      shipment.driver.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || shipment.status.toLowerCase() === statusFilter.toLowerCase()
    return matchesSearch && matchesStatus
  })

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 mb-2">Shipments</h2>
          <p className="text-slate-600">Manage and track all your shipments across Luzon</p>
        </div>
        <Button className="bg-amber-600 hover:bg-amber-700 text-white" onClick={() => setShowAddModal(true)}>
          <Plus className="h-4 w-4 mr-2" />
          New Shipment
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-l-4 border-l-blue-500">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">In Transit</p>
                <p className="text-2xl font-bold text-blue-600">8</p>
              </div>
              <Truck className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-amber-500">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">Loading</p>
                <p className="text-2xl font-bold text-amber-600">3</p>
              </div>
              <Package className="h-8 w-8 text-amber-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-500">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">Delivered</p>
                <p className="text-2xl font-bold text-green-600">24</p>
              </div>
              <MapPin className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-red-500">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">Delayed</p>
                <p className="text-2xl font-bold text-red-600">2</p>
              </div>
              <Clock className="h-8 w-8 text-red-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                placeholder="Search shipments..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <Button
                variant={statusFilter === "all" ? "default" : "outline"}
                onClick={() => setStatusFilter("all")}
                className={statusFilter === "all" ? "bg-amber-600 hover:bg-amber-700" : ""}
              >
                All
              </Button>
              <Button
                variant={statusFilter === "in transit" ? "default" : "outline"}
                onClick={() => setStatusFilter("in transit")}
                className={statusFilter === "in transit" ? "bg-amber-600 hover:bg-amber-700" : ""}
              >
                In Transit
              </Button>
              <Button
                variant={statusFilter === "loading" ? "default" : "outline"}
                onClick={() => setStatusFilter("loading")}
                className={statusFilter === "loading" ? "bg-amber-600 hover:bg-amber-700" : ""}
              >
                Loading
              </Button>
              <Button
                variant={statusFilter === "delivered" ? "default" : "outline"}
                onClick={() => setStatusFilter("delivered")}
                className={statusFilter === "delivered" ? "bg-amber-600 hover:bg-amber-700" : ""}
              >
                Delivered
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Shipments Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Truck className="h-5 w-5" />
            All Shipments ({filteredShipments.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredShipments.map((shipment) => (
              <div
                key={shipment.id}
                className="flex items-center justify-between p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
              >
                <div className="flex items-center gap-6 flex-1">
                  <div className="min-w-0">
                    <div className="font-semibold text-slate-900">{shipment.id}</div>
                    <div className="text-sm text-slate-600">{shipment.created}</div>
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-medium text-slate-900">
                      {shipment.origin} → {shipment.destination}
                    </div>
                    <div className="text-sm text-slate-600">
                      Driver: {shipment.driver} | Vehicle: {shipment.vehicle}
                    </div>
                  </div>

                  <div className="min-w-0">
                    <div className="text-sm font-medium text-slate-900">{shipment.cargo}</div>
                    <div className="text-sm text-slate-600">{shipment.weight}</div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <Badge className={getStatusColor(shipment.status)}>{shipment.status}</Badge>
                    <Badge className={getPriorityColor(shipment.priority)}>{shipment.priority}</Badge>
                  </div>

                  <div className="min-w-0 text-right">
                    <div className="flex items-center gap-1 text-sm text-slate-600">
                      <Clock className="h-4 w-4" />
                      ETA: {shipment.eta}
                    </div>
                  </div>
                </div>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>
                      <Eye className="mr-2 h-4 w-4" />
                      View Details
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Edit className="mr-2 h-4 w-4" />
                      Edit Shipment
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <MapPin className="mr-2 h-4 w-4" />
                      Track Location
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <AddShipmentModal isOpen={showAddModal} onClose={() => setShowAddModal(false)} onAdd={handleAddShipment} />
    </div>
  )
}
