import { Card } from "@/components/ui/card"
import type { VaccinationSchedule, FeedRequirements, ResourceNeeds, StaffingNeeds } from "@/lib/types"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

interface OperationsSectionProps {
  vaccinations: VaccinationSchedule[]
  feed: FeedRequirements[]
  resources: ResourceNeeds
  staffing: StaffingNeeds
}

export function OperationsSection({ vaccinations, feed, resources, staffing }: OperationsSectionProps) {
  const formatNumber = (num: number) => new Intl.NumberFormat("fr-FR").format(Math.round(num))
  const formatCurrency = (num: number) =>
    new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" }).format(num)

  return (
    <div className="space-y-6">
      {/* Staffing */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold">Besoins en personnel</h3>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <div className="rounded-lg border p-4">
            <p className="text-sm text-muted-foreground">Temps plein</p>
            <p className="mt-1 text-2xl font-bold">{staffing.fullTimeWorkers}</p>
          </div>
          <div className="rounded-lg border p-4">
            <p className="text-sm text-muted-foreground">Temps partiel</p>
            <p className="mt-1 text-2xl font-bold">{staffing.partTimeWorkers}</p>
          </div>
          <div className="rounded-lg border p-4">
            <p className="text-sm text-muted-foreground">Coût mensuel</p>
            <p className="mt-1 text-2xl font-bold">{formatCurrency(staffing.estimatedMonthlySalary)}</p>
          </div>
        </div>
      </Card>

      {/* Feed Requirements */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold">Besoins en alimentation</h3>
        <div className="mt-6 overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Type d'animal</TableHead>
                <TableHead className="text-right">Mensuel (kg)</TableHead>
                <TableHead className="text-right">Annuel (kg)</TableHead>
                <TableHead className="text-right">Coût mensuel</TableHead>
                <TableHead className="text-right">Coût annuel</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {feed.map((item) => (
                <TableRow key={item.animalType}>
                  <TableCell className="font-medium capitalize">{item.animalType}</TableCell>
                  <TableCell className="text-right">{formatNumber(item.monthlyTotal)}</TableCell>
                  <TableCell className="text-right">{formatNumber(item.annualTotal)}</TableCell>
                  <TableCell className="text-right">{formatCurrency(item.estimatedMonthlyCost)}</TableCell>
                  <TableCell className="text-right">{formatCurrency(item.estimatedAnnualCost)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>

      {/* Resources */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold">Besoins en ressources</h3>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="rounded-lg border p-4">
            <p className="font-medium">Eau</p>
            <div className="mt-3 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Quotidien</span>
                <span className="font-semibold">{formatNumber(resources.water.dailyLiters)} L</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Mensuel</span>
                <span className="font-semibold">{formatNumber(resources.water.monthlyLiters)} L</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Coût mensuel</span>
                <span className="font-semibold">{formatCurrency(resources.water.estimatedMonthlyCost)}</span>
              </div>
            </div>
          </div>
          <div className="rounded-lg border p-4">
            <p className="font-medium">Électricité</p>
            <div className="mt-3 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Mensuel</span>
                <span className="font-semibold">{formatNumber(resources.electricity.estimatedMonthlyKwh)} kWh</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Coût mensuel</span>
                <span className="font-semibold">{formatCurrency(resources.electricity.estimatedMonthlyCost)}</span>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Vaccinations */}
      {vaccinations.map((schedule) => (
        <Card key={schedule.animalType} className="p-6">
          <h3 className="text-lg font-semibold capitalize">Calendrier de vaccination - {schedule.animalType}</h3>
          <div className="mt-6 overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Vaccin</TableHead>
                  <TableHead>Âge / Période</TableHead>
                  <TableHead>Fréquence</TableHead>
                  <TableHead className="text-right">Coût par animal</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {schedule.vaccines.map((vaccine, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium">{vaccine.name}</TableCell>
                    <TableCell>{vaccine.ageOrPeriod}</TableCell>
                    <TableCell>{vaccine.frequency}</TableCell>
                    <TableCell className="text-right">{formatCurrency(vaccine.costPerAnimal)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </Card>
      ))}
    </div>
  )
}
