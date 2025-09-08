"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const data = [
  { month: "Ene", income: 40000, expenses: 24000 },
  { month: "Feb", income: 30000, expenses: 13980 },
  { month: "Mar", income: 20000, expenses: 18000 },
  { month: "Abr", income: 27800, expenses: 19080 },
  { month: "May", income: 18900, expenses: 12000 },
  { month: "Jun", income: 23900, expenses: 15000 },
]

export function RevenueChart() {
  return (
    <Card className="col-span-4">
      <CardHeader>
        <CardTitle>Resumen Financiero</CardTitle>
      </CardHeader>
      <CardContent className="pl-2">
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="income" fill="#8884d8" name="Ingresos" />
            <Bar dataKey="expenses" fill="#82ca9d" name="Gastos" />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}