import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Calendar, Clock, DollarSign, UserPlus } from "lucide-react"

const recentActivities = [
  {
    id: 1,
    type: "payment",
    title: "Pago recibido",
    description: "María García pagó cuota mensual",
    amount: "$5.000",
    time: "Hace 2 horas",
    icon: DollarSign,
    iconColor: "text-green-600"
  },
  {
    id: 2,
    type: "enrollment",
    title: "Nuevo inscripto",
    description: "Juan Pérez se inscribió a Yoga",
    time: "Hace 4 horas",
    icon: UserPlus,
    iconColor: "text-blue-600"
  },
  {
    id: 3,
    type: "class",
    title: "Clase cancelada",
    description: "Clase de Pilates cancelada por mantenimiento",
    time: "Hace 6 horas",
    icon: Calendar,
    iconColor: "text-red-600"
  },
  {
    id: 4,
    type: "attendance",
    title: "Asistencia registrada",
    description: "15 alumnos presentes en clase de Ballet",
    time: "Hace 1 día",
    icon: Clock,
    iconColor: "text-purple-600"
  }
]

export function RecentActivities() {
  return (
    <Card className="col-span-3">
      <CardHeader>
        <CardTitle>Actividad Reciente</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recentActivities.map((activity) => (
            <div key={activity.id} className="flex items-center space-x-4 rounded-lg border p-3">
              <div className="flex-shrink-0">
                <activity.icon className={`h-5 w-5 ${activity.iconColor}`} />
              </div>
              <div className="flex-1 space-y-1">
                <p className="text-sm font-medium leading-none">
                  {activity.title}
                </p>
                <p className="text-sm text-muted-foreground">
                  {activity.description}
                </p>
              </div>
              <div className="flex flex-col items-end space-y-1">
                {activity.amount && (
                  <Badge variant="secondary">{activity.amount}</Badge>
                )}
                <span className="text-xs text-muted-foreground">
                  {activity.time}
                </span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}