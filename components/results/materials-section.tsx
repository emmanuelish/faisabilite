import { Card } from "@/components/ui/card"
import type { MaterialItem } from "@/lib/types"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

interface MaterialsSectionProps {
  materials: MaterialItem[]
}

export function MaterialsSection({ materials }: MaterialsSectionProps) {
  const formatCurrency = (num: number) =>
    new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" }).format(num)

  const categories = Array.from(new Set(materials.map((m) => m.category)))

  return (
    <div className="space-y-6">
      {categories.map((category) => {
        const categoryMaterials = materials.filter((m) => m.category === category)
        const categoryTotal = categoryMaterials.reduce((sum, m) => sum + m.totalPrice, 0)

        return (
          <Card key={category} className="p-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold">{category}</h3>
              <span className="text-lg font-bold">{formatCurrency(categoryTotal)}</span>
            </div>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Matériau</TableHead>
                    <TableHead className="text-right">Quantité</TableHead>
                    <TableHead className="text-right">Prix unitaire</TableHead>
                    <TableHead className="text-right">Total</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {categoryMaterials.map((material, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{material.name}</TableCell>
                      <TableCell className="text-right">
                        {material.quantity} {material.unit}
                      </TableCell>
                      <TableCell className="text-right">{formatCurrency(material.unitPrice)}</TableCell>
                      <TableCell className="text-right font-semibold">{formatCurrency(material.totalPrice)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Card>
        )
      })}
    </div>
  )
}
