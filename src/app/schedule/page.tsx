"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { 
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  Users,
  Plus,
  Filter
} from "lucide-react"

// Mock data for demonstration
const scheduleData = [
  {
    id: "1",
    className: "Yoga para Principiantes",
    teacher: "Ana Martínez",
    dayOfWeek: 1,
    startTime: "09:00",
    endTime: "10:00",
    room: "Sala A",
    enrolled: 12,
    capacity: 15,
    activity: "Yoga",
    color: "bg-blue-100 text-blue-800 border-blue-200"
  },
  {
    id: "2",
    className: "Pilates Avanzado",
    teacher: "Carlos López",
    dayOfWeek: 1,
    startTime: "10:30",
    endTime: "11:30",
    room: "Sala B",
    enrolled: 8,
    capacity: 10,
    activity: "Pilates",
    color: "bg-green-100 text-green-800 border-green-200"
  },
  {
    id: "3",
    className: "Ballet Infantil",
    teacher: "Laura García",
    dayOfWeek: 1,
    startTime: "16:00",
    endTime: "17:00",
    room: "Sala C",
    enrolled: 18,
    capacity: 20,
    activity: "Ballet",
    color: "bg-purple-100 text-purple-800 border-purple-200"
  },
  {
    id: "4",
    className: "Zumba Fitness",
    teacher: "Miguel Rodríguez",
    dayOfWeek: 1,
    startTime: "18:00",
    endTime: "19:00",
    room: "Sala A",
    enrolled: 25,
    capacity: 25,
    activity: "Zumba",
    color: "bg-orange-100 text-orange-800 border-orange-200"
  },
  {
    id: "5",
    className: "Yoga para Principiantes",
    teacher: "Ana Martínez",
    dayOfWeek: 2,
    startTime: "09:00",
    endTime: "10:00",
    room: "Sala A",
    enrolled: 12,
    capacity: 15,
    activity: "Yoga",
    color: "bg-blue-100 text-blue-800 border-blue-200"
  },
  {
    id: "6",
    className: "Zumba Fitness",
    teacher: "Miguel Rodríguez",
    dayOfWeek: 2,
    startTime: "18:00",
    endTime: "19:00",
    room: "Sala A",
    enrolled: 25,
    capacity: 25,
    activity: "Zumba",
    color: "bg-orange-100 text-orange-800 border-orange-200"
  }
]

const timeSlots = [
  "08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", 
  "16:00", "17:00", "18:00", "19:00", "20:00", "21:00"
]

const dayNames = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"]

export default function SchedulePage() {
  const [currentWeek, setCurrentWeek] = useState(0)
  const [selectedRoom, setSelectedRoom] = useState("all")

  const getWeekDates = (weekOffset: number) => {
    const today = new Date()
    const currentDay = today.getDay()
    const monday = new Date(today)
    monday.setDate(today.getDate() - currentDay + (weekOffset * 7))
    
    return Array.from({ length: 7 }, (_, i) => {
      const date = new Date(monday)
      date.setDate(monday.getDate() + i)
      return date
    })
  }

  const getClassForTimeSlot = (dayOfWeek: number, timeSlot: string) => {
    return scheduleData.filter(classItem => {
      if (classItem.dayOfWeek !== dayOfWeek) return false
      
      const classStart = parseInt(classItem.startTime.replace(":", ""))
      const classEnd = parseInt(classItem.endTime.replace(":", ""))
      const slotTime = parseInt(timeSlot.replace(":", ""))
      
      return slotTime >= classStart && slotTime < classEnd
    })
  }

  const weekDates = getWeekDates(currentWeek)

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Horario</h1>
          <p className="text-muted-foreground">
            Vista semanal de todas las clases y actividades.
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <Filter className="mr-2 h-4 w-4" />
            Filtrar
          </Button>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Nueva Clase
          </Button>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentWeek(currentWeek - 1)}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <div className="text-lg font-semibold">
            Semana del {weekDates[0].getDate()} de {weekDates[0].toLocaleDateString('es-ES', { month: 'long' })}
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentWeek(currentWeek + 1)}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
        <Button variant="outline" size="sm">
          Hoy
        </Button>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <div className="min-w-[800px]">
              {/* Header with days */}
              <div className="grid grid-cols-8 border-b">
                <div className="p-4 border-r bg-muted/50">
                  <div className="text-sm font-medium">Hora</div>
                </div>
                {dayNames.map((day, index) => (
                  <div key={day} className="p-4 border-r text-center">
                    <div className="text-sm font-medium">{day}</div>
                    <div className="text-xs text-muted-foreground">
                      {weekDates[index].getDate()}
                    </div>
                  </div>
                ))}
              </div>

              {/* Time slots */}
              {timeSlots.map((timeSlot) => (
                <div key={timeSlot} className="grid grid-cols-8 border-b">
                  <div className="p-2 border-r bg-muted/50 text-center">
                    <div className="text-sm font-medium">{timeSlot}</div>
                  </div>
                  {dayNames.map((day, dayIndex) => {
                    const classes = getClassForTimeSlot(dayIndex, timeSlot)
                    return (
                      <div key={`${day}-${timeSlot}`} className="p-2 border-r min-h-[80px] align-top">
                        {classes.map((classItem) => (
                          <div
                            key={classItem.id}
                            className={`p-2 rounded-lg border mb-1 text-xs ${classItem.color}`}
                          >
                            <div className="font-medium">{classItem.className}</div>
                            <div className="flex items-center space-x-1 mt-1">
                              <Clock className="h-3 w-3" />
                              <span>{classItem.startTime}-{classItem.endTime}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <MapPin className="h-3 w-3" />
                              <span>{classItem.room}</span>
                            </div>
                            <div className="flex items-center justify-between mt-1">
                              <div className="flex items-center space-x-1">
                                <Avatar className="h-4 w-4">
                                  <AvatarFallback className="text-xs">
                                    {classItem.teacher.split(' ').map(n => n[0]).join('')}
                                  </AvatarFallback>
                                </Avatar>
                                <span className="text-xs">{classItem.teacher.split(' ')[0]}</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <Users className="h-3 w-3" />
                                <span className="text-xs">{classItem.enrolled}/{classItem.capacity}</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )
                  })}
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Legend */}
      <Card>
        <CardHeader>
          <CardTitle>Leyenda</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-blue-100 border border-blue-200 rounded"></div>
              <span className="text-sm">Yoga</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-green-100 border border-green-200 rounded"></div>
              <span className="text-sm">Pilates</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-purple-100 border border-purple-200 rounded"></div>
              <span className="text-sm">Ballet</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-orange-100 border border-orange-200 rounded"></div>
              <span className="text-sm">Zumba</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}