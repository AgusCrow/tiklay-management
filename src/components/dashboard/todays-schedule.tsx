import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Clock, MapPin, Users } from "lucide-react"

const todayClasses = [
  {
    id: 1,
    time: "09:00",
    name: "Yoga para Principiantes",
    teacher: "Ana Martínez",
    room: "Sala A",
    enrolled: 12,
    capacity: 15,
    status: "active"
  },
  {
    id: 2,
    time: "10:30",
    name: "Pilates Avanzado",
    teacher: "Carlos López",
    room: "Sala B",
    enrolled: 8,
    capacity: 10,
    status: "active"
  },
  {
    id: 3,
    time: "16:00",
    name: "Ballet Infantil",
    teacher: "Laura García",
    room: "Sala C",
    enrolled: 18,
    capacity: 20,
    status: "active"
  },
  {
    id: 4,
    time: "18:00",
    name: "Zumba Fitness",
    teacher: "Miguel Rodríguez",
    room: "Sala A",
    enrolled: 25,
    capacity: 25,
    status: "full"
  }
]

export function TodaysSchedule() {
  return (
    <Card className="col-span-3">
      <CardHeader>
        <CardTitle>Clases de Hoy</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {todayClasses.map((classItem) => (
            <div key={classItem.id} className="flex items-center space-x-4 rounded-lg border p-3">
              <div className="flex-shrink-0">
                <div className="text-sm font-medium">{classItem.time}</div>
              </div>
              <div className="flex-1 space-y-1">
                <p className="text-sm font-medium leading-none">
                  {classItem.name}
                </p>
                <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                  <span className="flex items-center">
                    <Avatar className="h-4 w-4 mr-1">
                      <AvatarFallback className="text-xs">
                        {classItem.teacher.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    {classItem.teacher}
                  </span>
                  <span className="flex items-center">
                    <MapPin className="h-3 w-3 mr-1" />
                    {classItem.room}
                  </span>
                  <span className="flex items-center">
                    <Users className="h-3 w-3 mr-1" />
                    {classItem.enrolled}/{classItem.capacity}
                  </span>
                </div>
              </div>
              <div className="flex-shrink-0">
                <Badge variant={classItem.status === "full" ? "destructive" : "secondary"}>
                  {classItem.status === "full" ? "Completo" : "Disponible"}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}