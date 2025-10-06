import { Card } from "@/components/ui/card"
import type { SurfaceCalculation } from "@/lib/types"

interface SurfaceSectionProps {
  surface: SurfaceCalculation
}

export function SurfaceSection({ surface }: SurfaceSectionProps) {
  const formatNumber = (num: number) => new Intl.NumberFormat("fr-FR").format(Math.round(num))

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <h3 className="text-lg font-semibold">Répartition des surfaces</h3>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <div className="rounded-lg border p-4">
            <p className="text-sm text-muted-foreground">Bâtiments</p>
            <p className="mt-1 text-2xl font-bold">{formatNumber(surface.buildingArea)} m²</p>
          </div>
          <div className="rounded-lg border p-4">
            <p className="text-sm text-muted-foreground">Espaces extérieurs</p>
            <p className="mt-1 text-2xl font-bold">{formatNumber(surface.outdoorArea)} m²</p>
          </div>
          <div className="rounded-lg border p-4">
            <p className="text-sm text-muted-foreground">Stockage</p>
            <p className="mt-1 text-2xl font-bold">{formatNumber(surface.storageArea)} m²</p>
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="text-lg font-semibold">Détail par type d'animal</h3>
        <div className="mt-6 space-y-4">
          {Object.entries(surface.breakdown).map(([animalType, data]) => (
            <div key={animalType} className="rounded-lg border p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium capitalize">{animalType}</p>
                  <p className="text-sm text-muted-foreground">{data.quantity} animaux</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">Intérieur: {formatNumber(data.indoorSpace)} m²</p>
                  <p className="text-sm text-muted-foreground">Extérieur: {formatNumber(data.outdoorSpace)} m²</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
