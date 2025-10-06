import type { Animal, StaffingNeeds } from "../types"
import { CALCULATION_RATIOS } from "./constants"

export function calculateStaffingNeeds(animals: Animal[]): StaffingNeeds {
  let totalWorkersNeeded = 0

  animals.forEach((animal) => {
    const ratio = CALCULATION_RATIOS.staffPerAnimals[animal.type]
    totalWorkersNeeded += animal.quantity / ratio
  })

  // Arrondir au nombre entier supérieur
  const fullTimeWorkers = Math.ceil(totalWorkersNeeded)
  const partTimeWorkers = totalWorkersNeeded > fullTimeWorkers - 0.5 ? 0 : 1

  const estimatedMonthlySalary =
    fullTimeWorkers * CALCULATION_RATIOS.monthlyWagePerWorker +
    partTimeWorkers * (CALCULATION_RATIOS.monthlyWagePerWorker * 0.5)

  return {
    fullTimeWorkers,
    partTimeWorkers,
    estimatedMonthlySalary,
    estimatedAnnualSalary: estimatedMonthlySalary * 12,
  }
}
