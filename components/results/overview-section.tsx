import { Card } from "@/components/ui/card"
import type { CalculationResults } from "@/lib/types"
import { Maximize2, Euro, TrendingUp, Users } from "lucide-react"

interface OverviewSectionProps {
  results: CalculationResults
}

export function OverviewSection({ results }: OverviewSectionProps) {
  const formatNumber = (num: number) => new Intl.NumberFormat("fr-FR").format(Math.round(num))
  const formatCurrency = (num: number) =>
    new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" }).format(num)

  const realisticScenario = results.scenarios.find((s) => s.type === "realiste")
  const year5Projection = realisticScenario?.projections[4]

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card className="p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Maximize2 className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Surface totale</p>
            <p className="text-2xl font-bold">{formatNumber(results.surface.totalArea)} m²</p>
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Euro className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Budget initial</p>
            <p className="text-2xl font-bold">{formatCurrency(results.budget.totalBudget)}</p>
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <TrendingUp className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">ROI Année 5</p>
            <p className="text-2xl font-bold">{year5Projection ? `${formatNumber(year5Projection.roi)}%` : "N/A"}</p>
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Users className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Personnel requis</p>
            <p className="text-2xl font-bold">{results.staffing.fullTimeWorkers} ETP</p>
          </div>
        </div>
      </Card>
    </div>
  )
}
