"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { 
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { 
  Plus, 
  Search, 
  MoreHorizontal, 
  Edit, 
  Trash2, 
  Eye,
  Clock,
  Users,
  Calendar,
  User
} from "lucide-react"

// Mock data for demonstration
const classesData = [
  {
    id: "1",
    name: "Yoga para Principiantes",
    activity: "Yoga",
    teacher: "Ana Martínez",
    maxStudents: 15,
    enrolledStudents: 12,
    schedules: [
      { dayOfWeek: 1, startTime: "09:00", endTime: "10:00", room: "Sala A" },
      { dayOfWeek: 3, startTime: "09:00", endTime: "10:00", room: "Sala A" },
      { dayOfWeek: 5, startTime: "09:00", endTime: "10:00", room: "Sala A" }
    ],
    isActive: true,
    basePrice: 5000
  },
  {
    id: "2",
    name: "Pilates Avanzado",
    activity: "Pilates",
    teacher: "Carlos López",
    maxStudents: 10,
    enrolledStudents: 8,
    schedules: [
      { dayOfWeek: 2, startTime: "10:30", endTime: "11:30", room: "Sala B" },
      { dayOfWeek: 4, startTime: "10:30", endTime: "11:30", room: "Sala B" }
    ],
    isActive: true,
    basePrice: 6000
  },
  {
    id: "3",
    name: "Ballet Infantil",
    activity: "Ballet",
    teacher: "Laura García",
    maxStudents: 20,
    enrolledStudents: 18,
    schedules: [
      { dayOfWeek: 1, startTime: "16:00", endTime: "17:00", room: "Sala C" },
      { dayOfWeek: 3, startTime: "16:00", endTime: "17:00", room: "Sala C" },
      { dayOfWeek: 5, startTime: "16:00", endTime: "17:00", room: "Sala C" }
    ],
    isActive: true,
    basePrice: 4500
  },
  {
    id: "4",
    name: "Zumba Fitness",
    activity: "Zumba",
    teacher: "Miguel Rodríguez",
    maxStudents: 25,
    enrolledStudents: 25,
    schedules: [
      { dayOfWeek: 2, startTime: "18:00", endTime: "19:00", room: "Sala A" },
      { dayOfWeek: 4, startTime: "18:00", endTime: "19:00", room: "Sala A" }
    ],
    isActive: true,
    basePrice: 4000
  }
]

const teachersData = [
  { id: "1", name: "Ana Martínez", specialty: "Yoga" },
  { id: "2", name: "Carlos López", specialty: "Pilates" },
  { id: "3", name: "Laura García", specialty: "Ballet" },
  { id: "4", name: "Miguel Rodríguez", specialty: "Zumba" }
]

const activitiesData = [
  { id: "1", name: "Yoga", duration: 60, basePrice: 5000 },
  { id: "2", name: "Pilates", duration: 60, basePrice: 6000 },
  { id: "3", name: "Ballet", duration: 60, basePrice: 4500 },
  { id: "4", name: "Zumba", duration: 60, basePrice: 4000 }
]

const dayNames = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"]

export default function ClassesPage() {
  const [classes, setClasses] = useState(classesData)
  const [searchTerm, setSearchTerm] = useState("")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingClass, setEditingClass] = useState(null)

  const filteredClasses = classes.filter(classItem =>
    classItem.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    classItem.activity.toLowerCase().includes(searchTerm.toLowerCase()) ||
    classItem.teacher.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const formatSchedules = (schedules: any[]) => {
    return schedules.map(schedule => 
      `${dayNames[schedule.dayOfWeek]} ${schedule.startTime}-${schedule.endTime} (${schedule.room})`
    ).join(", ")
  }

  const getCapacityBadge = (enrolled: number, max: number) => {
    const percentage = (enrolled / max) * 100
    if (percentage >= 100) {
      return <Badge className="bg-red-100 text-red-800">Completo</Badge>
    } else if (percentage >= 80) {
      return <Badge className="bg-yellow-100 text-yellow-800">Casi lleno</Badge>
    } else {
      return <Badge className="bg-green-100 text-green-800">Disponible</Badge>
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Clases</h1>
          <p className="text-muted-foreground">
            Gestiona las clases, horarios y asignación de profesores.
          </p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Nueva Clase
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Crear Nueva Clase</DialogTitle>
              <DialogDescription>
                Configura una nueva clase con su profesor y horarios.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="className">Nombre de la Clase</Label>
                <Input id="className" placeholder="Yoga para Principiantes" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="activity">Actividad</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccionar actividad" />
                    </SelectTrigger>
                    <SelectContent>
                      {activitiesData.map((activity) => (
                        <SelectItem key={activity.id} value={activity.id}>
                          {activity.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="teacher">Profesor</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccionar profesor" />
                    </SelectTrigger>
                    <SelectContent>
                      {teachersData.map((teacher) => (
                        <SelectItem key={teacher.id} value={teacher.id}>
                          {teacher.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="maxStudents">Capacidad Máxima</Label>
                  <Input id="maxStudents" type="number" placeholder="15" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="basePrice">Precio Base</Label>
                  <Input id="basePrice" type="number" placeholder="5000" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Horarios</Label>
                <div className="space-y-2">
                  <div className="grid grid-cols-3 gap-2">
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Día" />
                      </SelectTrigger>
                      <SelectContent>
                        {dayNames.map((day, index) => (
                          <SelectItem key={index} value={index.toString()}>
                            {day}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Input type="time" placeholder="09:00" />
                    <Input type="time" placeholder="10:00" />
                  </div>
                  <Input placeholder="Sala A" />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button type="submit" onClick={() => setIsAddDialogOpen(false)}>
                Crear Clase
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Lista de Clases</CardTitle>
          <div className="flex items-center space-x-2">
            <Search className="h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar clases..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="max-w-sm"
            />
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Clase</TableHead>
                  <TableHead>Profesor</TableHead>
                  <TableHead>Horarios</TableHead>
                  <TableHead>Capacidad</TableHead>
                  <TableHead>Precio</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead>Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredClasses.map((classItem) => (
                  <TableRow key={classItem.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium">{classItem.name}</div>
                        <div className="text-sm text-muted-foreground">
                          {classItem.activity}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <Avatar>
                          <AvatarImage src={`/avatars/teacher-${classItem.id}.png`} />
                          <AvatarFallback>
                            {classItem.teacher.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-medium">{classItem.teacher}</div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        {formatSchedules(classItem.schedules)}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <Users className="h-4 w-4" />
                        <span className="text-sm">
                          {classItem.enrolledStudents}/{classItem.maxStudents}
                        </span>
                        {getCapacityBadge(classItem.enrolledStudents, classItem.maxStudents)}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm font-medium">
                        ${classItem.basePrice.toLocaleString()}
                      </div>
                    </TableCell>
                    <TableCell>
                      {classItem.isActive ? (
                        <Badge className="bg-green-100 text-green-800">Activa</Badge>
                      ) : (
                        <Badge variant="secondary">Inactiva</Badge>
                      )}
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Acciones</DropdownMenuLabel>
                          <DropdownMenuItem>
                            <Eye className="mr-2 h-4 w-4" />
                            Ver Detalles
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Calendar className="mr-2 h-4 w-4" />
                            Ver Horario
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Edit className="mr-2 h-4 w-4" />
                            Editar
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-red-600">
                            <Trash2 className="mr-2 h-4 w-4" />
                            Eliminar
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}