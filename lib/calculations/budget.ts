import type { Animal, BudgetCalculation } from "../types"
import { ANIMAL_DEFAULTS, INFRASTRUCTURE_COSTS, CALCULATION_RATIOS } from "./constants"
import { calculateSurface } from "./surface"

export function calculateBudget(animals: Animal[]): BudgetCalculation {
  const surface = calculateSurface(animals)

  // Coûts d'infrastructure
  const buildingCost = surface.buildingArea * INFRASTRUCTURE_COSTS.buildingCostPerM2
  const storageCost = surface.storageArea * INFRASTRUCTURE_COSTS.storageAreaCostPerM2

  // Estimation du périmètre de clôture (approximation: racine carrée de la surface * 4)
  const perimeter = Math.sqrt(surface.outdoorArea) * 4
  const fencingCost = perimeter * INFRASTRUCTURE_COSTS.fencingCostPerM

  const waterSystemCost = INFRASTRUCTURE_COSTS.waterSystemBase
  const electricityCost = INFRASTRUCTURE_COSTS.electricitySystemBase

  // Coûts des animaux
  let animalsCost = 0
  animals.forEach((animal) => {
    const defaults = ANIMAL_DEFAULTS[animal.type]
    animalsCost += defaults.costPerAnimal * animal.quantity
  })

  // Coûts d'alimentation initiale (3 mois)
  let initialFeedCost = 0
  animals.forEach((animal) => {
    const defaults = ANIMAL_DEFAULTS[animal.type]
    const dailyCost = defaults.dailyFeedPerAnimal * defaults.feedCostPerKg * animal.quantity
    initialFeedCost += dailyCost * 90 // 3 mois
  })

  // Coûts vétérinaires initiaux
  let initialVeterinaryCost = 0
  animals.forEach((animal) => {
    // Estimation: 50 EUR par animal pour les premiers soins
    initialVeterinaryCost += 50 * animal.quantity
  })

  // Équipements d'alimentation et d'abreuvement
  let feedingEquipmentCost = 0
  animals.forEach((animal) => {
    // Estimation: 20 EUR par animal pour les équipements
    feedingEquipmentCost += 20 * animal.quantity
  })

  const infrastructure = buildingCost + storageCost + fencingCost + waterSystemCost + electricityCost
  const equipment = feedingEquipmentCost
  const initialStock = animalsCost + initialFeedCost
  const workingCapital = (initialFeedCost / 3) * CALCULATION_RATIOS.workingCapitalMonths

  const totalBudget = infrastructure + equipment + initialStock + workingCapital + initialVeterinaryCost

  return {
    totalBudget,
    infrastructure,
    equipment,
    initialStock,
    workingCapital,
    breakdown: {
      buildings: buildingCost + storageCost,
      fencing: fencingCost,
      waterSystem: waterSystemCost,
      feedingEquipment: feedingEquipmentCost,
      animals: animalsCost,
      feed: initialFeedCost,
      veterinary: initialVeterinaryCost,
      other: electricityCost,
    },
  }
}
