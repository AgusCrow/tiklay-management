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
  Calendar,
  MapPin,
  Users,
  Ticket,
  CreditCard,
  QrCode
} from "lucide-react"

// Mock data for demonstration
const eventsData = [
  {
    id: "1",
    title: "Workshop de Verano",
    description: "Intensivo de verano con profesores invitados",
    type: "WORKSHOP",
    startDate: "2024-02-15T09:00:00",
    endDate: "2024-02-15T17:00:00",
    location: "Sala Principal",
    capacity: 50,
    price: 15000,
    ticketsSold: 35,
    isActive: true,
    tickets: [
      {
        id: "1",
        student: { firstName: "María", lastName: "García" },
        ticketCode: "TCK001",
        price: 15000,
        status: "active",
        purchasedAt: "2024-01-10T10:00:00"
      },
      {
        id: "2",
        student: { firstName: "Juan", lastName: "Pérez" },
        ticketCode: "TCK002",
        price: 15000,
        status: "active",
        purchasedAt: "2024-01-12T14:30:00"
      }
    ]
  },
  {
    id: "2",
    title: "Recital de Fin de Año",
    description: "Presentación anual de todos los alumnos",
    type: "PERFORMANCE",
    startDate: "2024-12-20T18:00:00",
    endDate: "2024-12-20T21:00:00",
    location: "Teatro Municipal",
    capacity: 200,
    price: 5000,
    ticketsSold: 180,
    isActive: true,
    tickets: []
  },
  {
    id: "3",
    title: "Competencia Interna",
    description: "Competencia de ballet y jazz entre alumnos",
    type: "COMPETITION",
    startDate: "2024-03-10T09:00:00",
    endDate: "2024-03-10T18:00:00",
    location: "Sala A y B",
    capacity: 100,
    price: 0,
    ticketsSold: 80,
    isActive: true,
    tickets: []
  },
  {
    id: "4",
    title: "Clase Abierta",
    description: "Clase demostrativa gratuita para nuevos alumnos",
    type: "SOCIAL",
    startDate: "2024-01-25T16:00:00",
    endDate: "2024-01-25T17:00:00",
    location: "Sala C",
    capacity: 30,
    price: 0,
    ticketsSold: 25,
    isActive: true,
    tickets: []
  }
]

const studentsData = [
  { id: "1", name: "María García", email: "maria.garcia@email.com" },
  { id: "2", name: "Juan Pérez", email: "juan.perez@email.com" },
  { id: "3", name: "Laura López", email: "laura.lopez@email.com" },
  { id: "4", name: "Carlos Rodríguez", email: "carlos.rodriguez@email.com" }
]

export default function EventsPage() {
  const [events, setEvents] = useState(eventsData)
  const [searchTerm, setSearchTerm] = useState("")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isSellTicketDialogOpen, setIsSellTicketDialogOpen] = useState(false)
  const [selectedEvent, setSelectedEvent] = useState(null)

  const filteredEvents = events.filter(event =>
    event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    event.description.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const getTypeBadge = (type: string) => {
    switch (type) {
      case "WORKSHOP":
        return <Badge className="bg-blue-100 text-blue-800">Workshop</Badge>
      case "PERFORMANCE":
        return <Badge className="bg-purple-100 text-purple-800">Recital</Badge>
      case "COMPETITION":
        return <Badge className="bg-red-100 text-red-800">Competencia</Badge>
      case "SOCIAL":
        return <Badge className="bg-green-100 text-green-800">Social</Badge>
      default:
        return <Badge variant="outline">{type}</Badge>
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getCapacityBadge = (sold: number, capacity: number) => {
    const percentage = (sold / capacity) * 100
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
          <h1 className="text-3xl font-bold tracking-tight">Eventos</h1>
          <p className="text-muted-foreground">
            Gestiona eventos, venta de entradas y asistentes.
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Nuevo Evento
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle>Crear Nuevo Evento</DialogTitle>
                <DialogDescription>
                  Configura un nuevo evento con venta de entradas.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Título del Evento</Label>
                  <Input id="title" placeholder="Workshop de Verano" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Descripción</Label>
                  <Input id="description" placeholder="Intensivo de verano con profesores invitados" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="type">Tipo de Evento</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Seleccionar tipo" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="WORKSHOP">Workshop</SelectItem>
                        <SelectItem value="PERFORMANCE">Recital</SelectItem>
                        <SelectItem value="COMPETITION">Competencia</SelectItem>
                        <SelectItem value="SOCIAL">Social</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="location">Ubicación</Label>
                    <Input id="location" placeholder="Sala Principal" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="startDate">Fecha y Hora Inicio</Label>
                    <Input id="startDate" type="datetime-local" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="endDate">Fecha y Hora Fin</Label>
                    <Input id="endDate" type="datetime-local" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="capacity">Capacidad</Label>
                    <Input id="capacity" type="number" placeholder="50" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="price">Precio de Entrada</Label>
                    <Input id="price" type="number" placeholder="15000" />
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button type="submit" onClick={() => setIsAddDialogOpen(false)}>
                  Crear Evento
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Eventos Activos</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4</div>
            <p className="text-xs text-muted-foreground">
              2 este mes
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Entradas Vendidas</CardTitle>
            <Ticket className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">320</div>
            <p className="text-xs text-muted-foreground">
              Total capacidad: 380
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ingresos por Eventos</CardTitle>
            <CreditCard className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$525.000</div>
            <p className="text-xs text-muted-foreground">
              Este mes
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Próximo Evento</CardTitle>
            <MapPin className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5 días</div>
            <p className="text-xs text-muted-foreground">
              Workshop de Verano
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Lista de Eventos</CardTitle>
          <div className="flex items-center space-x-2">
            <Search className="h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar eventos..."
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
                  <TableHead>Evento</TableHead>
                  <TableHead>Tipo</TableHead>
                  <TableHead>Fecha</TableHead>
                  <TableHead>Ubicación</TableHead>
                  <TableHead>Entradas</TableHead>
                  <TableHead>Precio</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead>Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredEvents.map((event) => (
                  <TableRow key={event.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium">{event.title}</div>
                        <div className="text-sm text-muted-foreground">
                          {event.description}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      {getTypeBadge(event.type)}
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        {formatDate(event.startDate)}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-1">
                        <MapPin className="h-3 w-3" />
                        <span className="text-sm">{event.location}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <Users className="h-4 w-4" />
                        <span className="text-sm">
                          {event.ticketsSold}/{event.capacity}
                        </span>
                        {getCapacityBadge(event.ticketsSold, event.capacity)}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm font-medium">
                        {event.price > 0 ? `$${event.price.toLocaleString()}` : "Gratis"}
                      </div>
                    </TableCell>
                    <TableCell>
                      {event.isActive ? (
                        <Badge className="bg-green-100 text-green-800">Activo</Badge>
                      ) : (
                        <Badge variant="secondary">Inactivo</Badge>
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
                          {event.price > 0 && (
                            <DropdownMenuItem onClick={() => {
                              setSelectedEvent(event)
                              setIsSellTicketDialogOpen(true)
                            }}>
                              <Ticket className="mr-2 h-4 w-4" />
                              Vender Entrada
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuItem>
                            <QrCode className="mr-2 h-4 w-4" />
                            Ver Códigos QR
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

      {/* Sell Ticket Dialog */}
      <Dialog open={isSellTicketDialogOpen} onOpenChange={setIsSellTicketDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Vender Entrada</DialogTitle>
            <DialogDescription>
              Vende una entrada para el evento: {selectedEvent?.title}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="student">Estudiante</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Seleccionar estudiante" />
                </SelectTrigger>
                <SelectContent>
                  {studentsData.map((student) => (
                    <SelectItem key={student.id} value={student.id}>
                      {student.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="price">Precio</Label>
              <Input 
                id="price" 
                type="number" 
                value={selectedEvent?.price || 0} 
                disabled 
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="method">Método de Pago</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Método" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="CASH">Efectivo</SelectItem>
                  <SelectItem value="TRANSFER">Transferencia</SelectItem>
                  <SelectItem value="MERCADO_PAGO">Mercado Pago</SelectItem>
                  <SelectItem value="CREDIT_CARD">Tarjeta de Crédito</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button type="submit" onClick={() => setIsSellTicketDialogOpen(false)}>
              Vender Entrada
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}