"use client"

import { StatsCard } from "@/components/dashboard/stats-card"
import { RevenueChart } from "@/components/dashboard/revenue-chart"
import { TodaysSchedule } from "@/components/dashboard/todays-schedule"
import { RecentActivities } from "@/components/dashboard/recent-activities"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { 
  Users, 
  DollarSign, 
  Calendar, 
  TrendingUp, 
  CreditCard,
  AlertCircle
} from "lucide-react"

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Bienvenido de vuelta! Aquí tienes un resumen de tu negocio.
        </p>
      </div>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Alumnos"
          value="156"
          description="+12 nuevos este mes"
          icon={Users}
          trend={{ value: 8, isPositive: true }}
        />
        <StatsCard
          title="Ingresos Mensuales"
          value="$125.000"
          description="Meta: $150.000"
          icon={DollarSign}
          trend={{ value: 12, isPositive: true }}
        />
        <StatsCard
          title="Clases Activas"
          value="24"
          description="3 nuevas esta semana"
          icon={Calendar}
          trend={{ value: 15, isPositive: true }}
        />
        <StatsCard
          title="Pagos Pendientes"
          value="8"
          description="$45.000 por cobrar"
          icon={CreditCard}
          trend={{ value: 5, isPositive: false }}
        />
      </div>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <RevenueChart />
        <TodaysSchedule />
      </div>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <RecentActivities />
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Alertas y Notificaciones</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center space-x-4 rounded-lg border p-3 bg-yellow-50 border-yellow-200">
                <AlertCircle className="h-5 w-5 text-yellow-600" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-yellow-800">
                    Pagos pendientes
                  </p>
                  <p className="text-sm text-yellow-600">
                    8 alumnos tienen pagos atrasados
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-4 rounded-lg border p-3 bg-blue-50 border-blue-200">
                <Calendar className="h-5 w-5 text-blue-600" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-blue-800">
                    Evento próximo
                  </p>
                  <p className="text-sm text-blue-600">
                    Workshop de verano este sábado
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-4 rounded-lg border p-3 bg-green-50 border-green-200">
                <TrendingUp className="h-5 w-5 text-green-600" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-green-800">
                    Excelente rendimiento
                  </p>
                  <p className="text-sm text-green-600">
                    Asistencia del 92% esta semana
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}