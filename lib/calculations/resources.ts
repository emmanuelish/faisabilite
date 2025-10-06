import type { Animal, ResourceNeeds } from "../types"
import { ANIMAL_DEFAULTS } from "./constants"

export function calculateResourceNeeds(animals: Animal[]): ResourceNeeds {
  let totalDailyWater = 0
  let totalMonthlyKwh = 0

  animals.forEach((animal) => {
    const defaults = ANIMAL_DEFAULTS[animal.type]
    totalDailyWater += defaults.dailyWaterPerAnimal * animal.quantity

    // Estimation de la consommation électrique (éclairage, ventilation, etc.)
    // Approximation: 0.5 kWh par jour pour 10 animaux
    totalMonthlyKwh += (animal.quantity / 10) * 0.5 * 30
  })

  const monthlyWater = totalDailyWater * 30
  const waterCostPerLiter = 0.003 // 3 EUR par m³ = 0.003 EUR par litre
  const electricityCostPerKwh = 0.18 // EUR

  return {
    water: {
      dailyLiters: totalDailyWater,
      monthlyLiters: monthlyWater,
      estimatedMonthlyCost: monthlyWater * waterCostPerLiter,
    },
    electricity: {
      estimatedMonthlyKwh: totalMonthlyKwh,
      estimatedMonthlyCost: totalMonthlyKwh * electricityCostPerKwh,
    },
  }
}
