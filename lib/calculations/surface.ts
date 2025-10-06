import type { Animal, SurfaceCalculation } from "../types"
import { ANIMAL_DEFAULTS, CALCULATION_RATIOS } from "./constants"

export function calculateSurface(animals: Animal[]): SurfaceCalculation {
  let totalIndoorArea = 0
  let totalOutdoorArea = 0
  const breakdown: SurfaceCalculation["breakdown"] = {}

  // Calculer les surfaces pour chaque type d'animal
  animals.forEach((animal) => {
    const defaults = ANIMAL_DEFAULTS[animal.type]
    const indoorSpace = defaults.indoorSpacePerAnimal * animal.quantity
    const outdoorSpace = defaults.outdoorSpacePerAnimal * animal.quantity

    totalIndoorArea += indoorSpace
    totalOutdoorArea += outdoorSpace

    breakdown[animal.type] = {
      indoorSpace,
      outdoorSpace,
      quantity: animal.quantity,
    }
  })

  // Calculer la surface de stockage (15% de la surface totale)
  const storageArea = (totalIndoorArea + totalOutdoorArea) * CALCULATION_RATIOS.storageAreaRatio

  return {
    totalArea: totalIndoorArea + totalOutdoorArea + storageArea,
    buildingArea: totalIndoorArea,
    outdoorArea: totalOutdoorArea,
    storageArea,
    breakdown,
  }
}
