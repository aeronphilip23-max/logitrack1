"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Package, Search, Plus, TrendingUp, TrendingDown, Warehouse, Edit, Eye, MoreHorizontal, X } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

const inventoryData = [
  {
    id: "INV001",
    item: "Steel Beams - I-Beam 200mm",
    category: "Structural Steel",
    quantity: 125,
    minStock: 20,
    maxStock: 200,
    status: "In Stock",
    location: "Warehouse A - Section 1",
    supplier: "Manila Steel Corp",
    lastUpdated: "2024-01-15",
    unitPrice: 2500.0,
  },
  {
    id: "INV002",
    item: 'Concrete Blocks - Hollow 6"',
    category: "Masonry",
    quantity: 89,
    minStock: 100,
    maxStock: 500,
    status: "Low Stock",
    location: "Warehouse B - Section 2",
    supplier: "Bataan Concrete",
    lastUpdated: "2024-01-14",
    unitPrice: 45.0,
  },
  {
    id: "INV003",
    item: "Electrical Wire - 12 AWG",
    category: "Electrical",
    quantity: 2100,
    minStock: 300,
    maxStock: 3000,
    status: "In Stock",
    location: "Warehouse C - Section 1",
    supplier: "Philippine Wire Co",
    lastUpdated: "2024-01-15",
    unitPrice: 85.5,
  },
  {
    id: "INV004",
    item: "PVC Pipes - 4 inch",
    category: "Plumbing",
    quantity: 15,
    minStock: 50,
    maxStock: 200,
    status: "Low Stock",
    location: "Warehouse A - Section 3",
    supplier: "Pampanga Pipes",
    lastUpdated: "2024-01-13",
    unitPrice: 320.0,
  },
  {
    id: "INV005",
    item: "Cement - Portland Type I",
    category: "Construction Materials",
    quantity: 500,
    minStock: 100,
    maxStock: 1000,
    status: "In Stock",
    location: "Warehouse D - Section 1",
    supplier: "Holcim Philippines",
    lastUpdated: "2024-01-15",
    unitPrice: 285.0,
  },
  {
    id: "INV006",
    item: "Rebar - 16mm Grade 40",
    category: "Reinforcement",
    quantity: 340,
    minStock: 100,
    maxStock: 800,
    status: "In Stock",
    location: "Warehouse E - Section 2",
    supplier: "SteelAsia Manufacturing",
    lastUpdated: "2024-01-14",
    unitPrice: 650.0,
  },
]

const warehouseStats = {
  totalItems: 3169,
  lowStockItems: 2,
  warehouses: 5,
}

const getStatusColor = (status: string) => {
  switch (status.toLowerCase()) {
    case "in stock":
      return "bg-green-100 text-green-800"
    case "low stock":
      return "bg-yellow-100 text-yellow-800"
    case "out of stock":
      return "bg-gray-100 text-gray-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

const getStockLevel = (quantity: number, minStock: number, maxStock: number) => {
  const percentage = (quantity / maxStock) * 100
  if (quantity <= minStock) return { level: "low", color: "bg-yellow-500" }
  if (percentage <= 30) return { level: "low", color: "bg-yellow-500" }
  if (percentage <= 70) return { level: "medium", color: "bg-blue-500" }
  return { level: "high", color: "bg-green-500" }
}

const AddMaterialModal = ({
  isOpen,
  onClose,
  onAdd,
}: { isOpen: boolean; onClose: () => void; onAdd: (material: any) => void }) => {
  const [formData, setFormData] = useState({
    item: "",
    category: "",
    quantity: "",
    minStock: "",
    maxStock: "",
    location: "",
    supplier: "",
    unitPrice: "",
  })

  const categories = [
    "Structural Steel",
    "Masonry",
    "Electrical",
    "Plumbing",
    "Construction Materials",
    "Reinforcement",
    "Tools & Equipment",
    "Safety Equipment",
  ]

  const suppliers = [
    "Manila Steel Corp",
    "Bataan Concrete",
    "Philippine Wire Co",
    "Pampanga Pipes",
    "Holcim Philippines",
    "SteelAsia Manufacturing",
    "Cemex Philippines",
    "Republic Cement",
  ]

  const warehouses = [
    "Warehouse A - Section 1",
    "Warehouse A - Section 2",
    "Warehouse A - Section 3",
    "Warehouse B - Section 1",
    "Warehouse B - Section 2",
    "Warehouse C - Section 1",
    "Warehouse C - Section 2",
    "Warehouse D - Section 1",
    "Warehouse E - Section 1",
    "Warehouse E - Section 2",
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const quantity = Number.parseInt(formData.quantity)
    const minStock = Number.parseInt(formData.minStock)
    const status = quantity <= minStock ? "Low Stock" : "In Stock"

    const newMaterial = {
      id: `INV${String(Math.floor(Math.random() * 1000)).padStart(3, "0")}`,
      ...formData,
      quantity: quantity,
      minStock: minStock,
      maxStock: Number.parseInt(formData.maxStock),
      unitPrice: Number.parseFloat(formData.unitPrice),
      status: status,
      lastUpdated: new Date().toISOString().split("T")[0],
    }
    onAdd(newMaterial)
    setFormData({
      item: "",
      category: "",
      quantity: "",
      minStock: "",
      maxStock: "",
      location: "",
      supplier: "",
      unitPrice: "",
    })
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b">
          <h3 className="text-lg font-semibold">Add New Engineering Material</h3>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-2">Material Name</label>
              <Input
                type="text"
                placeholder="e.g., Steel Beams - I-Beam 200mm"
                value={formData.item}
                onChange={(e) => setFormData((prev) => ({ ...prev, item: e.target.value }))}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Category</label>
              <Select
                value={formData.category}
                onValueChange={(value) => setFormData((prev) => ({ ...prev, category: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Supplier</label>
              <Select
                value={formData.supplier}
                onValueChange={(value) => setFormData((prev) => ({ ...prev, supplier: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select supplier" />
                </SelectTrigger>
                <SelectContent>
                  {suppliers.map((supplier) => (
                    <SelectItem key={supplier} value={supplier}>
                      {supplier}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Current Quantity</label>
              <Input
                type="number"
                placeholder="e.g., 125"
                value={formData.quantity}
                onChange={(e) => setFormData((prev) => ({ ...prev, quantity: e.target.value }))}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Minimum Stock Level</label>
              <Input
                type="number"
                placeholder="e.g., 20"
                value={formData.minStock}
                onChange={(e) => setFormData((prev) => ({ ...prev, minStock: e.target.value }))}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Maximum Stock Level</label>
              <Input
                type="number"
                placeholder="e.g., 200"
                value={formData.maxStock}
                onChange={(e) => setFormData((prev) => ({ ...prev, maxStock: e.target.value }))}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Unit Price (₱)</label>
              <Input
                type="number"
                step="0.01"
                placeholder="e.g., 2500.00"
                value={formData.unitPrice}
                onChange={(e) => setFormData((prev) => ({ ...prev, unitPrice: e.target.value }))}
                required
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-2">Storage Location</label>
              <Select
                value={formData.location}
                onValueChange={(value) => setFormData((prev) => ({ ...prev, location: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select warehouse location" />
                </SelectTrigger>
                <SelectContent>
                  {warehouses.map((warehouse) => (
                    <SelectItem key={warehouse} value={warehouse}>
                      {warehouse}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="submit" className="bg-amber-600 hover:bg-amber-700 text-white">
              Add Material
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

export function InventoryPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [showAddModal, setShowAddModal] = useState(false)
  const [inventoryList, setInventoryList] = useState(inventoryData)

  const handleAddMaterial = (newMaterial: any) => {
    setInventoryList((prev) => [newMaterial, ...prev])
  }

  const handleQuickAction = (action: string) => {
    alert(`${action} functionality coming soon!`)
  }

  const filteredInventory = inventoryList.filter((item) => {
    const matchesSearch =
      item.item.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.supplier.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = categoryFilter === "all" || item.category.toLowerCase() === categoryFilter.toLowerCase()
    const matchesStatus = statusFilter === "all" || item.status.toLowerCase() === statusFilter.toLowerCase()
    return matchesSearch && matchesCategory && matchesStatus
  })

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 mb-2">Engineering Materials Inventory</h2>
          <p className="text-slate-600">Track and manage construction and engineering materials</p>
        </div>
        <Button className="bg-amber-600 hover:bg-amber-700 text-white" onClick={() => setShowAddModal(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Add New Material
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-l-4 border-l-blue-500">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">Total Items</p>
                <p className="text-2xl font-bold text-blue-600">{warehouseStats.totalItems.toLocaleString()}</p>
              </div>
              <Package className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-yellow-500">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">Low Stock</p>
                <p className="text-2xl font-bold text-yellow-600">{warehouseStats.lowStockItems}</p>
              </div>
              <TrendingDown className="h-8 w-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">Warehouses</p>
                <p className="text-2xl font-bold text-purple-600">{warehouseStats.warehouses}</p>
              </div>
              <Warehouse className="h-8 w-8 text-purple-500" />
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
                placeholder="Search materials..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="structural steel">Structural Steel</SelectItem>
                  <SelectItem value="masonry">Masonry</SelectItem>
                  <SelectItem value="electrical">Electrical</SelectItem>
                  <SelectItem value="plumbing">Plumbing</SelectItem>
                  <SelectItem value="construction materials">Construction Materials</SelectItem>
                  <SelectItem value="reinforcement">Reinforcement</SelectItem>
                </SelectContent>
              </Select>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="in stock">In Stock</SelectItem>
                  <SelectItem value="low stock">Low Stock</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Inventory Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Package className="h-5 w-5" />
            Engineering Materials ({filteredInventory.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredInventory.map((item) => {
              const stockLevel = getStockLevel(item.quantity, item.minStock, item.maxStock)
              const stockPercentage = (item.quantity / item.maxStock) * 100

              return (
                <div
                  key={item.id}
                  className="flex items-center justify-between p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  <div className="flex items-center gap-6 flex-1">
                    <div className="min-w-0">
                      <div className="font-semibold text-slate-900">{item.id}</div>
                      <div className="text-sm text-slate-600">{item.lastUpdated}</div>
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="font-medium text-slate-900">{item.item}</div>
                      <div className="text-sm text-slate-600">{item.location}</div>
                    </div>

                    <div className="min-w-0">
                      <Badge variant="outline" className="mb-1">
                        {item.category}
                      </Badge>
                      <div className="text-sm text-slate-600">{item.supplier}</div>
                    </div>

                    <div className="min-w-0 text-center">
                      <div className="font-semibold text-slate-900">{item.quantity.toLocaleString()}</div>
                      <div className="text-sm text-slate-600">units</div>
                      <div className="w-20 bg-slate-200 rounded-full h-2 mt-1">
                        <div
                          className={`h-2 rounded-full ${stockLevel.color}`}
                          style={{ width: `${Math.min(stockPercentage, 100)}%` }}
                        ></div>
                      </div>
                    </div>

                    <div className="min-w-0 text-right">
                      <div className="text-sm text-slate-600">₱{item.unitPrice.toLocaleString()} each</div>
                    </div>

                    <Badge className={getStatusColor(item.status)}>{item.status}</Badge>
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
                        Edit Item
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <TrendingUp className="mr-2 h-4 w-4" />
                        Restock
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Low Stock Alerts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>Concrete Blocks</span>
                <Badge className="bg-yellow-100 text-yellow-800">89 units</Badge>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span>PVC Pipes</span>
                <Badge className="bg-yellow-100 text-yellow-800">15 units</Badge>
              </div>
            </div>
            <Button
              variant="outline"
              className="w-full mt-4 bg-transparent hover:bg-amber-50 hover:border-amber-500"
              onClick={() => handleQuickAction("View All Alerts")}
            >
              View All Alerts
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>Steel beams restocked (+50)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span>New supplier added</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                <span>Low stock alert triggered</span>
              </div>
            </div>
            <Button
              variant="outline"
              className="w-full mt-4 bg-transparent hover:bg-amber-50 hover:border-amber-500"
              onClick={() => handleQuickAction("View Activity Log")}
            >
              View Activity Log
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <Button
              variant="outline"
              className="w-full justify-start bg-transparent hover:bg-amber-50 hover:border-amber-500"
              onClick={() => handleQuickAction("Bulk Import")}
            >
              <Package className="h-4 w-4 mr-2" />
              Bulk Import
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start bg-transparent hover:bg-amber-50 hover:border-amber-500"
              onClick={() => handleQuickAction("Generate Report")}
            >
              <TrendingUp className="h-4 w-4 mr-2" />
              Generate Report
            </Button>
          </CardContent>
        </Card>
      </div>

      <AddMaterialModal isOpen={showAddModal} onClose={() => setShowAddModal(false)} onAdd={handleAddMaterial} />
    </div>
  )
}
