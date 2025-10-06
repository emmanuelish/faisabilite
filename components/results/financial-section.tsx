"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import type { Scenario } from "@/lib/types"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"

interface FinancialSectionProps {
  scenarios: Scenario[]
}

export function FinancialSection({ scenarios }: FinancialSectionProps) {
  const [selectedScenario, setSelectedScenario] = useState<Scenario>(
    scenarios.find((s) => s.type === "realiste") || scenarios[0],
  )

  const formatCurrency = (num: number) =>
    new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(num)

  const chartData = selectedScenario.projections.map((p) => ({
    année: `Année ${p.year}`,
    revenus: p.revenue,
    coûts: p.operatingCosts,
    profit: p.netProfit,
  }))

  const roiData = selectedScenario.projections.map((p) => ({
    année: `Année ${p.year}`,
    roi: p.roi,
  }))

  return (
    <div className="space-y-6">
      {/* Scenario Selector */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold">Sélectionner un scénario</h3>
        <Tabs
          value={selectedScenario.type}
          onValueChange={(value) => setSelectedScenario(scenarios.find((s) => s.type === value)!)}
          className="mt-4"
        >
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="optimiste">Optimiste</TabsTrigger>
            <TabsTrigger value="realiste">Réaliste</TabsTrigger>
            <TabsTrigger value="pessimiste">Pessimiste</TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="mt-6 grid gap-4 md:grid-cols-4">
          <div className="rounded-lg border p-4">
            <p className="text-sm text-muted-foreground">Taux de production</p>
            <p className="mt-1 text-xl font-bold">{(selectedScenario.assumptions.productionRate * 100).toFixed(0)}%</p>
          </div>
          <div className="rounded-lg border p-4">
            <p className="text-sm text-muted-foreground">Taux de mortalité</p>
            <p className="mt-1 text-xl font-bold">{(selectedScenario.assumptions.mortalityRate * 100).toFixed(0)}%</p>
          </div>
          <div className="rounded-lg border p-4">
            <p className="text-sm text-muted-foreground">Variation prix</p>
            <p className="mt-1 text-xl font-bold">{(selectedScenario.assumptions.priceVariation * 100).toFixed(0)}%</p>
          </div>
          <div className="rounded-lg border p-4">
            <p className="text-sm text-muted-foreground">Variation coûts</p>
            <p className="mt-1 text-xl font-bold">{(selectedScenario.assumptions.costVariation * 100).toFixed(0)}%</p>
          </div>
        </div>
      </Card>

      {/* Revenue vs Costs Chart */}
      <Card className="p-6">
        <h3 className="mb-6 text-lg font-semibold">Revenus vs Coûts</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="année" />
            <YAxis tickFormatter={(value) => `${(value / 1000).toFixed(0)}k€`} />
            <Tooltip formatter={(value: number) => formatCurrency(value)} />
            <Legend />
            <Bar dataKey="revenus" fill="hsl(var(--chart-1))" name="Revenus" />
            <Bar dataKey="coûts" fill="hsl(var(--chart-2))" name="Coûts" />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* ROI Chart */}
      <Card className="p-6">
        <h3 className="mb-6 text-lg font-semibold">Retour sur investissement (ROI)</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={roiData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="année" />
            <YAxis tickFormatter={(value) => `${value.toFixed(0)}%`} />
            <Tooltip formatter={(value: number) => `${value.toFixed(2)}%`} />
            <Legend />
            <Line type="monotone" dataKey="roi" stroke="hsl(var(--chart-3))" strokeWidth={2} name="ROI" />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      {/* Projections Table */}
      <Card className="p-6">
        <h3 className="mb-6 text-lg font-semibold">Projections détaillées</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="pb-3 text-left">Année</th>
                <th className="pb-3 text-right">Revenus</th>
                <th className="pb-3 text-right">Coûts</th>
                <th className="pb-3 text-right">Profit net</th>
                <th className="pb-3 text-right">Profit cumulé</th>
                <th className="pb-3 text-right">ROI</th>
              </tr>
            </thead>
            <tbody>
              {selectedScenario.projections.map((projection) => (
                <tr key={projection.year} className="border-b">
                  <td className="py-3">Année {projection.year}</td>
                  <td className="py-3 text-right">{formatCurrency(projection.revenue)}</td>
                  <td className="py-3 text-right">{formatCurrency(projection.operatingCosts)}</td>
                  <td className="py-3 text-right font-semibold">{formatCurrency(projection.netProfit)}</td>
                  <td className="py-3 text-right">{formatCurrency(projection.cumulativeProfit)}</td>
                  <td className="py-3 text-right font-semibold">{projection.roi.toFixed(2)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
