"use client"

import { Button } from "@/components/ui/button"
import { Package, Home, Truck, FileText, Settings } from "lucide-react"

interface SidebarProps {
  activeItem: string
  onItemClick: (item: string) => void
}

const sidebarItems = [
  { icon: Home, label: "Dashboard", id: "dashboard" },
  { icon: Truck, label: "Shipments", id: "shipments" },
  { icon: FileText, label: "Reports", id: "reports" },
  { icon: Package, label: "Inventory", id: "inventory" },
  { icon: Settings, label: "Settings", id: "settings" },
]

export function Sidebar({ activeItem, onItemClick }: SidebarProps) {
  return (
    <div className="w-64 bg-slate-900 border-r border-slate-800">
      <div className="p-6">
        <div className="flex items-center gap-2 mb-8">
          <Package className="h-8 w-8 text-amber-500" />
          <h1 className="text-xl font-bold text-white">LogiTrack</h1>
        </div>

        <nav className="space-y-2">
          {sidebarItems.map((item) => (
            <Button
              key={item.id}
              variant={activeItem === item.id ? "default" : "ghost"}
              className={`w-full justify-start gap-3 ${
                activeItem === item.id
                  ? "bg-amber-600 text-white hover:bg-amber-700"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              }`}
              onClick={() => onItemClick(item.id)}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Button>
          ))}
        </nav>
      </div>
    </div>
  )
}
