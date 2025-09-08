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
  DollarSign,
  Calendar,
  CreditCard,
  AlertCircle,
  Calculator,
  Users,
  TrendingUp
} from "lucide-react"

// Mock data for demonstration
const paymentsData = [
  {
    id: "1",
    student: {
      id: "1",
      firstName: "María",
      lastName: "García",
      email: "maria.garcia@email.com"
    },
    amount: 8500,
    status: "PAID",
    method: "TRANSFER",
    description: "Cuota mensual + servicio médico",
    dueDate: "2024-01-15",
    paidAt: "2024-01-15",
    medicalServiceFee: 1000,
    baseAmount: 7500,
    teacherShare: 4225,
    spaceShare: 4275
  },
  {
    id: "2",
    student: {
      id: "2",
      firstName: "Juan",
      lastName: "Pérez",
      email: "juan.perez@email.com"
    },
    amount: 8500,
    status: "PAID",
    method: "MERCADO_PAGO",
    description: "Cuota mensual + servicio médico",
    dueDate: "2024-01-10",
    paidAt: "2024-01-10",
    medicalServiceFee: 1000,
    baseAmount: 7500,
    teacherShare: 4225,
    spaceShare: 4275
  },
  {
    id: "3",
    student: {
      id: "3",
      firstName: "Laura",
      lastName: "López",
      email: "laura.lopez@email.com"
    },
    amount: 8500,
    status: "OVERDUE",
    method: null,
    description: "Cuota mensual + servicio médico",
    dueDate: "2023-12-20",
    paidAt: null,
    medicalServiceFee: 1000,
    baseAmount: 7500,
    teacherShare: 4225,
    spaceShare: 4275
  },
  {
    id: "4",
    student: {
      id: "4",
      firstName: "Carlos",
      lastName: "Rodríguez",
      email: "carlos.rodriguez@email.com"
    },
    amount: 8500,
    status: "PENDING",
    method: null,
    description: "Cuota mensual + servicio médico",
    dueDate: "2024-01-20",
    paidAt: null,
    medicalServiceFee: 1000,
    baseAmount: 7500,
    teacherShare: 4225,
    spaceShare: 4275
  }
]

const studentsData = [
  { id: "1", name: "María García", email: "maria.garcia@email.com" },
  { id: "2", name: "Juan Pérez", email: "juan.perez@email.com" },
  { id: "3", name: "Laura López", email: "laura.lopez@email.com" },
  { id: "4", name: "Carlos Rodríguez", email: "carlos.rodriguez@email.com" }
]

const settingsData = {
  medicalServiceFee: 1000,
  currency: "ARS"
}

export default function PaymentsPage() {
  const [payments, setPayments] = useState(paymentsData)
  const [searchTerm, setSearchTerm] = useState("")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false)
  const [calculatorAmount, setCalculatorAmount] = useState(7500)

  const filteredPayments = payments.filter(payment =>
    `${payment.student.firstName} ${payment.student.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
    payment.student.email.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "PAID":
        return <Badge className="bg-green-100 text-green-800">Pagado</Badge>
      case "PENDING":
        return <Badge className="bg-yellow-100 text-yellow-800">Pendiente</Badge>
      case "OVERDUE":
        return <Badge className="bg-red-100 text-red-800">Atrasado</Badge>
      case "CANCELLED":
        return <Badge variant="secondary">Cancelado</Badge>
      default:
        return <Badge variant="outline">Desconocido</Badge>
    }
  }

  const getMethodBadge = (method: string | null) => {
    if (!method) return <Badge variant="outline">No definido</Badge>
    
    switch (method) {
      case "CASH":
        return <Badge className="bg-green-100 text-green-800">Efectivo</Badge>
      case "TRANSFER":
        return <Badge className="bg-blue-100 text-blue-800">Transferencia</Badge>
      case "MERCADO_PAGO":
        return <Badge className="bg-purple-100 text-purple-800">Mercado Pago</Badge>
      case "CREDIT_CARD":
        return <Badge className="bg-orange-100 text-orange-800">Tarjeta</Badge>
      default:
        return <Badge variant="outline">{method}</Badge>
    }
  }

  const calculatePaymentSplit = (baseAmount: number) => {
    const medicalServiceFee = settingsData.medicalServiceFee
    const total = baseAmount + medicalServiceFee
    const teacherShare = (total - medicalServiceFee) * 0.65
    const spaceShare = (total - medicalServiceFee) * 0.35 + medicalServiceFee
    
    return {
      total,
      medicalServiceFee,
      teacherShare,
      spaceShare
    }
  }

  const calculation = calculatePaymentSplit(calculatorAmount)

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Pagos</h1>
          <p className="text-muted-foreground">
            Gestiona los pagos de los alumnos con servicio médico incluido.
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Dialog open={isCalculatorOpen} onOpenChange={setIsCalculatorOpen}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <Calculator className="mr-2 h-4 w-4" />
                Calculadora
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Calculadora de Pagos</DialogTitle>
                <DialogDescription>
                  Calcula la distribución de pagos con servicio médico.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="baseAmount">Monto Base</Label>
                  <Input
                    id="baseAmount"
                    type="number"
                    value={calculatorAmount}
                    onChange={(e) => setCalculatorAmount(Number(e.target.value))}
                    placeholder="7500"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Servicio Médico</Label>
                  <Input value={settingsData.medicalServiceFee.toLocaleString()} disabled />
                </div>
                <div className="border-t pt-4 space-y-2">
                  <div className="flex justify-between">
                    <span>Total:</span>
                    <span className="font-medium">${calculation.total.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Profesor (65%):</span>
                    <span>${calculation.teacherShare.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Espacio (35% + servicio médico):</span>
                    <span>${calculation.spaceShare.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </DialogContent>
          </Dialog>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Nuevo Pago
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Registrar Nuevo Pago</DialogTitle>
                <DialogDescription>
                  Registra un pago para un estudiante.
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
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="amount">Monto Base</Label>
                    <Input id="amount" type="number" placeholder="7500" />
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
                <div className="space-y-2">
                  <Label htmlFor="dueDate">Fecha de Vencimiento</Label>
                  <Input id="dueDate" type="date" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Descripción</Label>
                  <Input id="description" placeholder="Cuota mensual" />
                </div>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <div className="text-sm font-medium mb-2">Resumen del Pago</div>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span>Monto Base:</span>
                      <span>$7.500</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Servicio Médico:</span>
                      <span>$1.000</span>
                    </div>
                    <div className="flex justify-between font-medium border-t pt-1">
                      <span>Total:</span>
                      <span>$8.500</span>
                    </div>
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button type="submit" onClick={() => setIsAddDialogOpen(false)}>
                  Registrar Pago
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
            <CardTitle className="text-sm font-medium">Total Recaudado</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$17.000</div>
            <p className="text-xs text-muted-foreground">
              2 pagos este mes
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pendientes</CardTitle>
            <AlertCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$8.500</div>
            <p className="text-xs text-muted-foreground">
              1 pago pendiente
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Atrasados</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$8.500</div>
            <p className="text-xs text-muted-foreground">
              1 pago atrasado
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Servicio Médico</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$4.000</div>
            <p className="text-xs text-muted-foreground">
              4 alumnos activos
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Lista de Pagos</CardTitle>
          <div className="flex items-center space-x-2">
            <Search className="h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar pagos..."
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
                  <TableHead>Estudiante</TableHead>
                  <TableHead>Monto</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead>Método</TableHead>
                  <TableHead>Fecha de Vencimiento</TableHead>
                  <TableHead>Fecha de Pago</TableHead>
                  <TableHead>Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredPayments.map((payment) => (
                  <TableRow key={payment.id}>
                    <TableCell>
                      <div className="flex items-center space-x-3">
                        <Avatar>
                          <AvatarImage src={`/avatars/${payment.student.id}.png`} />
                          <AvatarFallback>
                            {payment.student.firstName[0]}{payment.student.lastName[0]}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-medium">
                            {payment.student.firstName} {payment.student.lastName}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {payment.student.email}
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <div className="font-medium">${payment.amount.toLocaleString()}</div>
                        <div className="text-xs text-muted-foreground">
                          Base: ${payment.baseAmount.toLocaleString()} + Médico: ${payment.medicalServiceFee.toLocaleString()}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      {getStatusBadge(payment.status)}
                    </TableCell>
                    <TableCell>
                      {getMethodBadge(payment.method)}
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">{payment.dueDate}</div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        {payment.paidAt || "-"}
                      </div>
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
                          {payment.status !== "PAID" && (
                            <DropdownMenuItem>
                              <CreditCard className="mr-2 h-4 w-4" />
                              Marcar como Pagado
                            </DropdownMenuItem>
                          )}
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