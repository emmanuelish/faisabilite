import type { Animal, FeedRequirements } from "../types"
import { ANIMAL_DEFAULTS } from "./constants"

export function calculateFeedRequirements(animals: Animal[]): FeedRequirements[] {
  return animals.map((animal) => {
    const defaults = ANIMAL_DEFAULTS[animal.type]
    const dailyPerAnimal = defaults.dailyFeedPerAnimal
    const dailyTotal = dailyPerAnimal * animal.quantity
    const monthlyTotal = dailyTotal * 30
    const annualTotal = dailyTotal * 365

    const dailyCost = dailyTotal * defaults.feedCostPerKg
    const estimatedMonthlyCost = dailyCost * 30
    const estimatedAnnualCost = dailyCost * 365

    return {
      animalType: animal.type,
      dailyPerAnimal,
      monthlyTotal,
      annualTotal,
      estimatedMonthlyCost,
      estimatedAnnualCost,
    }
  })
}
