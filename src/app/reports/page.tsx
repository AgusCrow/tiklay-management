"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { 
  Calendar,
  Download,
  Filter,
  BarChart3,
  PieChart,
  TrendingUp,
  Users,
  DollarSign,
  Clock,
  FileText,
  Mail,
  Printer
} from "lucide-react"

// Mock data for demonstration
const reportData = {
  attendance: {
    byClass: [
      { className: "Yoga para Principiantes", totalClasses: 12, present: 10, absent: 2, rate: 83.3 },
      { className: "Pilates Avanzado", totalClasses: 8, present: 7, absent: 1, rate: 87.5 },
      { className: "Ballet Infantil", totalClasses: 12, present: 11, absent: 1, rate: 91.7 },
      { className: "Zumba Fitness", totalClasses: 8, present: 8, absent: 0, rate: 100 }
    ],
    byMonth: [
      { month: "Ene", rate: 85.2 },
      { month: "Feb", rate: 87.1 },
      { month: "Mar", rate: 89.3 },
      { month: "Abr", rate: 91.5 },
      { month: "May", rate: 90.8 },
      { month: "Jun", rate: 92.1 }
    ]
  },
  financial: {
    income: [
      { month: "Ene", amount: 125000, students: 156 },
      { month: "Feb", amount: 118000, students: 148 },
      { month: "Mar", amount: 132000, students: 165 },
      { month: "Abr", amount: 145000, students: 181 },
      { month: "May", amount: 138000, students: 172 },
      { month: "Jun", amount: 152000, students: 190 }
    ],
    expenses: [
      { month: "Ene", amount: 85000 },
      { month: "Feb", amount: 78000 },
      { month: "Mar", amount: 92000 },
      { month: "Abr", amount: 88000 },
      { month: "May", amount: 81000 },
      { month: "Jun", amount: 95000 }
    ],
    profit: [
      { month: "Ene", amount: 40000 },
      { month: "Feb", amount: 40000 },
      { month: "Mar", amount: 40000 },
      { month: "Abr", amount: 57000 },
      { month: "May", amount: 57000 },
      { month: "Jun", amount: 57000 }
    ]
  },
  students: {
    byActivity: [
      { activity: "Yoga", students: 45, percentage: 28.8 },
      { activity: "Pilates", students: 38, percentage: 24.4 },
      { activity: "Ballet", students: 42, percentage: 26.9 },
      { activity: "Zumba", students: 31, percentage: 19.9 }
    ],
    retention: [
      { month: "Ene", newStudents: 12, retainedStudents: 144, rate: 92.3 },
      { month: "Feb", newStudents: 8, retainedStudents: 140, rate: 94.6 },
      { month: "Mar", newStudents: 17, retainedStudents: 148, rate: 89.7 },
      { month: "Abr", newStudents: 16, retainedStudents: 165, rate: 91.2 },
      { month: "May", newStudents: 9, retainedStudents: 163, rate: 94.8 },
      { month: "Jun", newStudents: 18, retainedStudents: 172, rate: 90.5 }
    ]
  }
}

export default function ReportsPage() {
  const [selectedReport, setSelectedReport] = useState("attendance")
  const [dateRange, setDateRange] = useState("last30days")
  const [exportFormat, setExportFormat] = useState("pdf")

  const reportTypes = [
    { value: "attendance", label: "Asistencia", icon: Clock },
    { value: "financial", label: "Financiero", icon: DollarSign },
    { value: "students", label: "Estudiantes", icon: Users },
    { value: "classes", label: "Clases", icon: BarChart3 },
    { value: "payments", label: "Pagos", icon: CreditCard },
    { value: "events", label: "Eventos", icon: Calendar }
  ]

  const dateRanges = [
    { value: "last7days", label: "Últimos 7 días" },
    { value: "last30days", label: "Últimos 30 días" },
    { value: "last90days", label: "Últimos 90 días" },
    { value: "thismonth", label: "Este mes" },
    { value: "lastmonth", label: "Mes pasado" },
    { value: "custom", label: "Personalizado" }
  ]

  const exportFormats = [
    { value: "pdf", label: "PDF" },
    { value: "excel", label: "Excel" },
    { value: "csv", label: "CSV" }
  ]

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS'
    }).format(amount)
  }

  const renderAttendanceReport = () => (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Asistencia General</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">90.8%</div>
            <p className="text-xs text-muted-foreground">
              +2.3% desde el mes pasado
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Mejor Clase</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Zumba</div>
            <p className="text-xs text-muted-foreground">
              100% asistencia
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Clases</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">40</div>
            <p className="text-xs text-muted-foreground">
              Este mes
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ausencias</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4</div>
            <p className="text-xs text-muted-foreground">
              Total este mes
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Asistencia por Clase</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {reportData.attendance.byClass.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">{item.className}</div>
                    <div className="text-sm text-muted-foreground">
                      {item.present}/{item.total} asistencias
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full" 
                        style={{ width: `${item.rate}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium">{item.rate}%</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Tendencia Mensual</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {reportData.attendance.byMonth.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="font-medium">{item.month}</div>
                  <div className="flex items-center space-x-2">
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-green-600 h-2 rounded-full" 
                        style={{ width: `${item.rate}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium">{item.rate}%</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )

  const renderFinancialReport = () => (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ingresos Totales</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(810000)}</div>
            <p className="text-xs text-muted-foreground">
              Últimos 6 meses
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Gastos Totales</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(519000)}</div>
            <p className="text-xs text-muted-foreground">
              Últimos 6 meses
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Beneficio Neto</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(291000)}</div>
            <p className="text-xs text-muted-foreground">
              36% margen
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Promedio Mensual</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(135000)}</div>
            <p className="text-xs text-muted-foreground">
              Ingresos promedio
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Ingresos Mensuales</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {reportData.financial.income.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="font-medium">{item.month}</div>
                  <div className="text-sm">
                    {formatCurrency(item.amount)}
                    <div className="text-xs text-muted-foreground">
                      {item.students} alumnos
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Gastos Mensuales</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {reportData.financial.expenses.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="font-medium">{item.month}</div>
                  <div className="text-sm font-medium">
                    {formatCurrency(item.amount)}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Beneficio Mensual</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {reportData.financial.profit.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="font-medium">{item.month}</div>
                  <div className="text-sm font-medium text-green-600">
                    {formatCurrency(item.amount)}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )

  const renderStudentsReport = () => (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Alumnos</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">190</div>
            <p className="text-xs text-muted-foreground">
              +18 nuevos este mes
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tasa de Retención</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">90.5%</div>
            <p className="text-xs text-muted-foreground">
              Excelente retención
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Actividad Popular</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Yoga</div>
            <p className="text-xs text-muted-foreground">
              45 alumnos
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Nuevos Inscritos</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">18</div>
            <p className="text-xs text-muted-foreground">
              Este mes
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Distribución por Actividad</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {reportData.students.byActivity.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">{item.activity}</div>
                    <div className="text-sm text-muted-foreground">
                      {item.students} alumnos
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-purple-600 h-2 rounded-full" 
                        style={{ width: `${item.percentage}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium">{item.percentage}%</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Retención Mensual</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {reportData.students.retention.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">{item.month}</div>
                    <div className="text-sm text-muted-foreground">
                      {item.newStudents} nuevos, {item.retainedStudents} retenidos
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-green-600 h-2 rounded-full" 
                        style={{ width: `${item.rate}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium">{item.rate}%</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )

  const renderReportContent = () => {
    switch (selectedReport) {
      case "attendance":
        return renderAttendanceReport()
      case "financial":
        return renderFinancialReport()
      case "students":
        return renderStudentsReport()
      default:
        return (
          <Card>
            <CardContent className="flex items-center justify-center h-64">
              <div className="text-center">
                <FileText className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground">Selecciona un tipo de reporte para ver los datos</p>
              </div>
            </CardContent>
          </Card>
        )
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Reportes</h1>
          <p className="text-muted-foreground">
            Analiza el rendimiento y genera reportes detallados.
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Select value={exportFormat} onValueChange={setExportFormat}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {exportFormats.map((format) => (
                <SelectItem key={format.value} value={format.value}>
                  {format.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Printer className="mr-2 h-4 w-4" />
            Imprimir
          </Button>
          <Button>
            <Download className="mr-2 h-4 w-4" />
            Exportar
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-wrap gap-4">
            <div className="flex-1 min-w-64">
              <label className="text-sm font-medium mb-2 block">Tipo de Reporte</label>
              <Select value={selectedReport} onValueChange={setSelectedReport}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {reportTypes.map((type) => (
                    <SelectItem key={type.value} value={type.value}>
                      <div className="flex items-center space-x-2">
                        <type.icon className="h-4 w-4" />
                        <span>{type.label}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex-1 min-w-48">
              <label className="text-sm font-medium mb-2 block">Rango de Fechas</label>
              <Select value={dateRange} onValueChange={setDateRange}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {dateRanges.map((range) => (
                    <SelectItem key={range.value} value={range.value}>
                      {range.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            {dateRange === "custom" && (
              <div className="flex gap-2">
                <Input type="date" placeholder="Fecha inicio" />
                <Input type="date" placeholder="Fecha fin" />
              </div>
            )}
            <div className="flex items-end">
              <Button variant="outline">
                <Filter className="mr-2 h-4 w-4" />
                Aplicar Filtros
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Report Content */}
      {renderReportContent()}
    </div>
  )
}