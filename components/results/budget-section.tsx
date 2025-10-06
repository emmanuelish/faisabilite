import { Card } from "@/components/ui/card"
import type { BudgetCalculation } from "@/lib/types"

interface BudgetSectionProps {
  budget: BudgetCalculation
}

export function BudgetSection({ budget }: BudgetSectionProps) {
  const formatCurrency = (num: number) =>
    new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" }).format(num)

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <h3 className="text-lg font-semibold">Répartition du budget</h3>
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-lg border p-4">
            <p className="text-sm text-muted-foreground">Infrastructure</p>
            <p className="mt-1 text-xl font-bold">{formatCurrency(budget.infrastructure)}</p>
          </div>
          <div className="rounded-lg border p-4">
            <p className="text-sm text-muted-foreground">Équipement</p>
            <p className="mt-1 text-xl font-bold">{formatCurrency(budget.equipment)}</p>
          </div>
          <div className="rounded-lg border p-4">
            <p className="text-sm text-muted-foreground">Stock initial</p>
            <p className="mt-1 text-xl font-bold">{formatCurrency(budget.initialStock)}</p>
          </div>
          <div className="rounded-lg border p-4">
            <p className="text-sm text-muted-foreground">Fonds de roulement</p>
            <p className="mt-1 text-xl font-bold">{formatCurrency(budget.workingCapital)}</p>
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="text-lg font-semibold">Détail des coûts</h3>
        <div className="mt-6 space-y-3">
          {Object.entries(budget.breakdown).map(([category, amount]) => (
            <div key={category} className="flex items-center justify-between rounded-lg border p-3">
              <span className="capitalize">{category}</span>
              <span className="font-semibold">{formatCurrency(amount)}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
