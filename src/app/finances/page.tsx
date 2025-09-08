"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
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
  TrendingUp,
  TrendingDown,
  Calendar,
  Receipt,
  CreditCard,
  PiggyBank,
  AlertTriangle
} from "lucide-react"

// Mock data for demonstration
const expensesData = [
  {
    id: "1",
    description: "Alquiler del local",
    amount: 150000,
    category: "rent",
    date: "2024-01-01",
    receiptUrl: null,
    notes: "Alquiler mensual del local principal"
  },
  {
    id: "2",
    description: "Servicios (luz, agua, internet)",
    amount: 25000,
    category: "utilities",
    date: "2024-01-05",
    receiptUrl: "/receipts/utilities-jan.pdf",
    notes: "Pago de servicios básicos"
  },
  {
    id: "3",
    description: "Material de limpieza",
    amount: 8000,
    category: "supplies",
    date: "2024-01-10",
    receiptUrl: null,
    notes: "Compra de productos de limpieza"
  },
  {
    id: "4",
    description: "Mantenimiento de equipos",
    amount: 15000,
    category: "maintenance",
    date: "2024-01-15",
    receiptUrl: "/receipts/maintenance-jan.pdf",
    notes: "Mantenimiento de sonido y aire acondicionado"
  },
  {
    id: "5",
    description: "Pago a profesores",
    amount: 85000,
    category: "salaries",
    date: "2024-01-20",
    receiptUrl: null,
    notes: "Pago mensual a profesores"
  }
]

const teacherPaymentsData = [
  {
    id: "1",
    teacher: {
      id: "1",
      firstName: "Ana",
      lastName: "Martínez",
      specialty: "Yoga"
    },
    amount: 42250,
    periodStart: "2024-01-01",
    periodEnd: "2024-01-31",
    details: JSON.stringify({
      totalStudents: 15,
      baseAmount: 75000,
      medicalServiceFee: 10000,
      teacherPercentage: 65,
      calculation: "(85000 - 10000) * 0.65 = 48750"
    }),
    paidAt: "2024-01-25"
  },
  {
    id: "2",
    teacher: {
      id: "2",
      firstName: "Carlos",
      lastName: "López",
      specialty: "Pilates"
    },
    amount: 35750,
    periodStart: "2024-01-01",
    periodEnd: "2024-01-31",
    details: JSON.stringify({
      totalStudents: 10,
      baseAmount: 60000,
      medicalServiceFee: 10000,
      teacherPercentage: 65,
      calculation: "(60000 - 10000) * 0.65 = 32500"
    }),
    paidAt: "2024-01-25"
  }
]

const categoryOptions = [
  { value: "rent", label: "Alquiler" },
  { value: "utilities", label: "Servicios" },
  { value: "supplies", label: "Materiales" },
  { value: "maintenance", label: "Mantenimiento" },
  { value: "salaries", label: "Salarios" },
  { value: "marketing", label: "Marketing" },
  { value: "insurance", label: "Seguros" },
  { value: "other", label: "Otros" }
]

export default function FinancesPage() {
  const [expenses, setExpenses] = useState(expensesData)
  const [teacherPayments, setTeacherPayments] = useState(teacherPaymentsData)
  const [searchTerm, setSearchTerm] = useState("")
  const [isAddExpenseDialogOpen, setIsAddExpenseDialogOpen] = useState(false)
  const [isAddPaymentDialogOpen, setIsAddPaymentDialogOpen] = useState(false)

  const filteredExpenses = expenses.filter(expense =>
    expense.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    expense.category.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const getCategoryBadge = (category: string) => {
    const categoryObj = categoryOptions.find(opt => opt.value === category)
    return <Badge variant="outline">{categoryObj?.label || category}</Badge>
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS'
    }).format(amount)
  }

  const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0)
  const totalTeacherPayments = teacherPayments.reduce((sum, payment) => sum + payment.amount, 0)
  const estimatedIncome = 300000 // Mock estimated income
  const netProfit = estimatedIncome - totalExpenses - totalTeacherPayments

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Finanzas</h1>
          <p className="text-muted-foreground">
            Gestiona ingresos, gastos y pagos a profesores.
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Dialog open={isAddExpenseDialogOpen} onOpenChange={setIsAddExpenseDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <Plus className="mr-2 h-4 w-4" />
                Nuevo Gasto
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Registrar Nuevo Gasto</DialogTitle>
                <DialogDescription>
                  Registra un nuevo gasto o expense.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="description">Descripción</Label>
                  <Input id="description" placeholder="Alquiler del local" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="amount">Monto</Label>
                    <Input id="amount" type="number" placeholder="150000" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="category">Categoría</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Seleccionar" />
                      </SelectTrigger>
                      <SelectContent>
                        {categoryOptions.map((option) => (
                          <SelectItem key={option.value} value={option.value}>
                            {option.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="date">Fecha</Label>
                  <Input id="date" type="date" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="notes">Notas</Label>
                  <Input id="notes" placeholder="Información adicional" />
                </div>
              </div>
              <DialogFooter>
                <Button type="submit" onClick={() => setIsAddExpenseDialogOpen(false)}>
                  Registrar Gasto
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
          <Dialog open={isAddPaymentDialogOpen} onOpenChange={setIsAddPaymentDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Pago a Profesor
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle>Registrar Pago a Profesor</DialogTitle>
                <DialogDescription>
                  Calcula y registra el pago a un profesor.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="teacher">Profesor</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccionar profesor" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">Ana Martínez - Yoga</SelectItem>
                      <SelectItem value="2">Carlos López - Pilates</SelectItem>
                      <SelectItem value="3">Laura García - Ballet</SelectItem>
                      <SelectItem value="4">Miguel Rodríguez - Zumba</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="periodStart">Inicio del Período</Label>
                    <Input id="periodStart" type="date" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="periodEnd">Fin del Período</Label>
                    <Input id="periodEnd" type="date" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="baseAmount">Monto Base Total</Label>
                  <Input id="baseAmount" type="number" placeholder="75000" />
                </div>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <div className="text-sm font-medium mb-2">Cálculo del Pago</div>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span>Servicio Médico:</span>
                      <span>$10.000</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Total:</span>
                      <span>$85.000</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Profesor (65%):</span>
                      <span className="font-medium">$48.750</span>
                    </div>
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button type="submit" onClick={() => setIsAddPaymentDialogOpen(false)}>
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
            <CardTitle className="text-sm font-medium">Ingresos Estimados</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(estimatedIncome)}</div>
            <p className="text-xs text-muted-foreground">
              +12% desde el mes pasado
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Gastos</CardTitle>
            <TrendingDown className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(totalExpenses)}</div>
            <p className="text-xs text-muted-foreground">
              {expenses.length} gastos registrados
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pagos a Profesores</CardTitle>
            <PiggyBank className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(totalTeacherPayments)}</div>
            <p className="text-xs text-muted-foreground">
              {teacherPayments.length} pagos realizados
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Beneficio Neto</CardTitle>
            {netProfit >= 0 ? (
              <TrendingUp className="h-4 w-4 text-green-600" />
            ) : (
              <AlertTriangle className="h-4 w-4 text-red-600" />
            )}
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${netProfit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {formatCurrency(netProfit)}
            </div>
            <p className="text-xs text-muted-foreground">
              {netProfit >= 0 ? 'Positivo' : 'Negativo'}
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {/* Expenses Table */}
        <Card>
          <CardHeader>
            <CardTitle>Gastos</CardTitle>
            <div className="flex items-center space-x-2">
              <Search className="h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar gastos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="max-w-sm"
              />
            </div>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border max-h-96 overflow-y-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Descripción</TableHead>
                    <TableHead>Categoría</TableHead>
                    <TableHead>Monto</TableHead>
                    <TableHead>Fecha</TableHead>
                    <TableHead>Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredExpenses.map((expense) => (
                    <TableRow key={expense.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{expense.description}</div>
                          {expense.notes && (
                            <div className="text-sm text-muted-foreground">
                              {expense.notes}
                            </div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        {getCategoryBadge(expense.category)}
                      </TableCell>
                      <TableCell>
                        <div className="font-medium">
                          {formatCurrency(expense.amount)}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">
                          {new Date(expense.date).toLocaleDateString('es-ES')}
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
                            {expense.receiptUrl && (
                              <DropdownMenuItem>
                                <Receipt className="mr-2 h-4 w-4" />
                                Ver Comprobante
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

        {/* Teacher Payments Table */}
        <Card>
          <CardHeader>
            <CardTitle>Pagos a Profesores</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border max-h-96 overflow-y-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Profesor</TableHead>
                    <TableHead>Período</TableHead>
                    <TableHead>Monto</TableHead>
                    <TableHead>Estado</TableHead>
                    <TableHead>Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {teacherPayments.map((payment) => (
                    <TableRow key={payment.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">
                            {payment.teacher.firstName} {payment.teacher.lastName}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {payment.teacher.specialty}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">
                          {new Date(payment.periodStart).toLocaleDateString('es-ES')} - {' '}
                          {new Date(payment.periodEnd).toLocaleDateString('es-ES')}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="font-medium">
                          {formatCurrency(payment.amount)}
                        </div>
                      </TableCell>
                      <TableCell>
                        {payment.paidAt ? (
                          <Badge className="bg-green-100 text-green-800">Pagado</Badge>
                        ) : (
                          <Badge className="bg-yellow-100 text-yellow-800">Pendiente</Badge>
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
                              <Calculator className="mr-2 h-4 w-4" />
                              Ver Cálculo
                            </DropdownMenuItem>
                            {!payment.paidAt && (
                              <DropdownMenuItem>
                                <CreditCard className="mr-2 h-4 w-4" />
                                Marcar como Pagado
                              </DropdownMenuItem>
                            )}
                            <DropdownMenuItem>
                              <Edit className="mr-2 h-4 w-4" />
                              Editar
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
    </div>
  )
}