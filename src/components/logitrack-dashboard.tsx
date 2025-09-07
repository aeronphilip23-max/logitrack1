"use client"

import { useState } from "react"
import { Sidebar } from "@/components/layout/sidebar"
import { CalendarWidget } from "@/components/layout/calendar-widget"
import { ProfileDropdown } from "@/components/layout/profile-dropdown"
import { DashboardPage } from "@/components/pages/dashboard-page"
import { ShipmentsPage } from "@/components/pages/shipments-page"
import { ReportsPage } from "@/components/pages/reports-page"
import { InventoryPage } from "@/components/pages/inventory-page"
import { SettingsPage } from "@/components/pages/settings-page"

interface User {
  email: string
  fullName: string
}

interface LogiTrackDashboardProps {
  user: User
  onLogout: () => void
}

export function LogiTrackDashboard({ user, onLogout }: LogiTrackDashboardProps) {
  const [activeItem, setActiveItem] = useState("dashboard")
  const [currentUser, setCurrentUser] = useState(user)

  const handleUserUpdate = (updatedUser: typeof user) => {
    setCurrentUser(updatedUser)
    localStorage.setItem("logitrack_user", JSON.stringify(updatedUser))
  }

  const renderContent = () => {
    switch (activeItem) {
      case "dashboard":
        return <DashboardPage />
      case "shipments":
        return <ShipmentsPage />
      case "reports":
        return <ReportsPage />
      case "inventory":
        return <InventoryPage />
      case "settings":
        return <SettingsPage user={currentUser} onUpdateUser={handleUserUpdate} />
      default:
        return <DashboardPage />
    }
  }

  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar activeItem={activeItem} onItemClick={setActiveItem} />

      <div className="flex-1 flex">
        <div className="flex-1 overflow-auto">{renderContent()}</div>

        {/* Right Sidebar with Calendar and Profile */}
        <div className="w-80 p-6 border-l border-slate-200 bg-white">
          <div className="flex justify-end mb-6">
            <ProfileDropdown user={currentUser} onLogout={onLogout} />
          </div>
          <CalendarWidget />
        </div>
      </div>
    </div>
  )
}
