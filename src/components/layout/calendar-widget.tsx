"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar, ChevronLeft, ChevronRight, BarChart3, Plus, X, Clock } from "lucide-react"

interface ScheduledShipment {
  id: string
  date: string
  title: string
  origin: string
  destination: string
  priority: "High" | "Medium" | "Low"
}

const ScheduleShipmentModal = ({
  isOpen,
  onClose,
  selectedDate,
  onSchedule,
}: {
  isOpen: boolean
  onClose: () => void
  selectedDate: Date | null
  onSchedule: (shipment: ScheduledShipment) => void
}) => {
  const [formData, setFormData] = useState({
    title: "",
    origin: "",
    destination: "",
    priority: "Medium" as "High" | "Medium" | "Low",
  })

  const luzonCities = [
    "Manila, Metro Manila",
    "Quezon City, Metro Manila",
    "Caloocan, Metro Manila",
    "Makati, Metro Manila",
    "Pasig, Metro Manila",
    "Baguio City, Benguet",
    "San Fernando, Pampanga",
    "Angeles City, Pampanga",
    "Tarlac City, Tarlac",
    "Batangas City, Batangas",
    "Lipa City, Batangas",
    "Calamba, Laguna",
    "Antipolo, Rizal",
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedDate) return

    const newShipment: ScheduledShipment = {
      id: `SCH${String(Math.floor(Math.random() * 1000)).padStart(3, "0")}`,
      date: selectedDate.toISOString().split("T")[0],
      ...formData,
    }

    onSchedule(newShipment)
    setFormData({
      title: "",
      origin: "",
      destination: "",
      priority: "Medium",
    })
    onClose()
  }

  if (!isOpen || !selectedDate) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-md w-full">
        <div className="flex items-center justify-between p-6 border-b">
          <h3 className="text-lg font-semibold">
            Schedule Shipment - {selectedDate.toLocaleDateString("en-US", { month: "long", day: "numeric" })}
          </h3>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Shipment Title</label>
            <Input
              type="text"
              placeholder="e.g., Steel Beams Delivery"
              value={formData.title}
              onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
              required
            />
          </div>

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
            <label className="block text-sm font-medium text-slate-700 mb-2">Priority</label>
            <Select
              value={formData.priority}
              onValueChange={(value) =>
                setFormData((prev) => ({ ...prev, priority: value as "High" | "Medium" | "Low" }))
              }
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

          <div className="flex gap-3 pt-4">
            <Button type="submit" className="bg-amber-600 hover:bg-amber-700 text-white">
              Schedule Shipment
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

export function CalendarWidget() {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [scheduledShipments, setScheduledShipments] = useState<ScheduledShipment[]>([
    {
      id: "SCH001",
      date: "2024-01-20",
      title: "Steel Beams Delivery",
      origin: "Manila, Metro Manila",
      destination: "Quezon City, Metro Manila",
      priority: "High",
    },
    {
      id: "SCH002",
      date: "2024-01-25",
      title: "Concrete Blocks Transport",
      origin: "Calamba, Laguna",
      destination: "Batangas City, Batangas",
      priority: "Medium",
    },
  ])
  const [showScheduleModal, setShowScheduleModal] = useState(false)
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
  }

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay()
  }

  const navigateMonth = (direction: "prev" | "next") => {
    setCurrentDate((prev) => {
      const newDate = new Date(prev)
      if (direction === "prev") {
        newDate.setMonth(prev.getMonth() - 1)
      } else {
        newDate.setMonth(prev.getMonth() + 1)
      }
      return newDate
    })
  }

  const handleDateClick = (day: number) => {
    const clickedDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day)
    setSelectedDate(clickedDate)
    setShowScheduleModal(true)
  }

  const handleScheduleShipment = (shipment: ScheduledShipment) => {
    setScheduledShipments((prev) => [...prev, shipment])
  }

  const getShipmentsForDate = (day: number) => {
    const dateStr = new Date(currentDate.getFullYear(), currentDate.getMonth(), day).toISOString().split("T")[0]
    return scheduledShipments.filter((shipment) => shipment.date === dateStr)
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "High":
        return "bg-red-500"
      case "Medium":
        return "bg-yellow-500"
      case "Low":
        return "bg-green-500"
      default:
        return "bg-gray-500"
    }
  }

  const renderCalendar = () => {
    const daysInMonth = getDaysInMonth(currentDate)
    const firstDay = getFirstDayOfMonth(currentDate)
    const today = new Date()
    const isCurrentMonth =
      currentDate.getMonth() === today.getMonth() && currentDate.getFullYear() === today.getFullYear()

    const days = []

    // Empty cells for days before the first day of the month
    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`} className="h-12"></div>)
    }

    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const isToday = isCurrentMonth && day === today.getDate()
      const dayShipments = getShipmentsForDate(day)

      days.push(
        <div
          key={day}
          className={`h-12 flex flex-col items-center justify-start text-sm cursor-pointer rounded p-1 relative ${
            isToday ? "bg-amber-100 border border-amber-500" : "hover:bg-slate-50"
          }`}
          onClick={() => handleDateClick(day)}
        >
          <span className={`${isToday ? "font-semibold text-amber-700" : ""}`}>{day}</span>
          {dayShipments.length > 0 && (
            <div className="flex gap-1 mt-1">
              {dayShipments.slice(0, 2).map((shipment) => (
                <div
                  key={shipment.id}
                  className={`w-2 h-2 rounded-full ${getPriorityColor(shipment.priority)}`}
                  title={shipment.title}
                ></div>
              ))}
              {dayShipments.length > 2 && (
                <div className="w-2 h-2 rounded-full bg-gray-400" title={`+${dayShipments.length - 2} more`}></div>
              )}
            </div>
          )}
        </div>,
      )
    }

    return days
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Shipment Calendar
            </CardTitle>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={() => navigateMonth("prev")}>
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="sm" onClick={() => navigateMonth("next")}>
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <div className="text-lg font-semibold">
            {currentDate.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-7 gap-1 mb-2">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
              <div key={day} className="h-8 flex items-center justify-center text-xs font-medium text-slate-600">
                {day}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1">{renderCalendar()}</div>
          <div className="flex items-center gap-4 mt-4 text-xs">
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-red-500"></div>
              <span>High Priority</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
              <span>Medium Priority</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-green-500"></div>
              <span>Low Priority</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Upcoming Shipments</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {scheduledShipments
              .filter((shipment) => new Date(shipment.date) >= new Date())
              .slice(0, 3)
              .map((shipment) => (
                <div
                  key={shipment.id}
                  className="flex items-center justify-between p-2 border border-slate-200 rounded"
                >
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${getPriorityColor(shipment.priority)}`}></div>
                    <div>
                      <div className="text-sm font-medium">{shipment.title}</div>
                      <div className="text-xs text-slate-600">
                        {new Date(shipment.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                      </div>
                    </div>
                  </div>
                  <Clock className="h-4 w-4 text-slate-400" />
                </div>
              ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Button
            className="w-full justify-start bg-transparent hover:bg-amber-50 hover:border-amber-500"
            variant="outline"
            onClick={() => {
              setSelectedDate(new Date())
              setShowScheduleModal(true)
            }}
          >
            <Plus className="h-4 w-4 mr-2" />
            Schedule Shipment
          </Button>
          <Button
            className="w-full justify-start bg-transparent hover:bg-amber-50 hover:border-amber-500"
            variant="outline"
          >
            <BarChart3 className="h-4 w-4 mr-2" />
            Generate Report
          </Button>
        </CardContent>
      </Card>

      <ScheduleShipmentModal
        isOpen={showScheduleModal}
        onClose={() => setShowScheduleModal(false)}
        selectedDate={selectedDate}
        onSchedule={handleScheduleShipment}
      />
    </div>
  )
}
