import type { Animal, Scenario } from "../types"
import { ANIMAL_DEFAULTS } from "./constants"
import { calculateBudget } from "./budget"
import { calculateFeedRequirements } from "./feed"
import { calculateResourceNeeds } from "./resources"
import { calculateStaffingNeeds } from "./staffing"

function calculateAnnualRevenue(animals: Animal[], productionRate: number): number {
  let totalRevenue = 0

  animals.forEach((animal) => {
    const defaults = ANIMAL_DEFAULTS[animal.type]
    const effectiveQuantity = animal.quantity * (1 - defaults.mortalityRate) * productionRate

    switch (animal.type) {
      case "poulets":
        // Revenus des œufs
        totalRevenue += effectiveQuantity * defaults.eggsPerYear * defaults.eggPrice
        break
      case "bovins":
        // Revenus du lait
        totalRevenue += effectiveQuantity * defaults.milkPerDay * 365 * defaults.milkPrice
        break
      case "porcs":
        // Revenus de la vente de viande (2 cycles par an)
        const cyclesPerYear = 12 / defaults.productionCycleMonths
        totalRevenue += effectiveQuantity * defaults.weightAtSale * defaults.pricePerKg * cyclesPerYear
        break
      case "caprins":
        // Revenus du lait
        totalRevenue += effectiveQuantity * defaults.milkPerDay * 365 * defaults.milkPrice
        break
      case "ovins":
        // Revenus de la laine et de la viande
        totalRevenue += effectiveQuantity * defaults.woolPerYear * defaults.woolPrice
        break
    }
  })

  return totalRevenue
}

function calculateAnnualCosts(animals: Animal[], costVariation: number): number {
  const feedRequirements = calculateFeedRequirements(animals)
  const resources = calculateResourceNeeds(animals)
  const staffing = calculateStaffingNeeds(animals)

  let totalFeedCost = 0
  feedRequirements.forEach((feed) => {
    totalFeedCost += feed.estimatedAnnualCost
  })

  const waterCost = resources.water.estimatedMonthlyCost * 12
  const electricityCost = resources.electricity.estimatedMonthlyCost * 12
  const salaryCost = staffing.estimatedAnnualSalary

  // Coûts vétérinaires annuels (estimation: 5% du coût des animaux)
  let veterinaryCost = 0
  animals.forEach((animal) => {
    const defaults = ANIMAL_DEFAULTS[animal.type]
    veterinaryCost += defaults.costPerAnimal * animal.quantity * 0.05
  })

  // Autres coûts (maintenance, assurance, etc.) - 10% des coûts totaux
  const baseCosts = totalFeedCost + waterCost + electricityCost + salaryCost + veterinaryCost
  const otherCosts = baseCosts * 0.1

  return (baseCosts + otherCosts) * (1 + costVariation)
}

export function calculateScenarios(animals: Animal[]): Scenario[] {
  const budget = calculateBudget(animals)
  const initialInvestment = budget.totalBudget

  const scenarios: Scenario[] = [
    {
      type: "optimiste",
      label: "Scénario Optimiste",
      projections: [],
      assumptions: {
        productionRate: 0.95, // 95% de production
        mortalityRate: 0.02, // 2% de mortalité
        priceVariation: 0.1, // +10% sur les prix
        costVariation: -0.05, // -5% sur les coûts
      },
    },
    {
      type: "realiste",
      label: "Scénario Réaliste",
      projections: [],
      assumptions: {
        productionRate: 0.85, // 85% de production
        mortalityRate: 0.05, // 5% de mortalité
        priceVariation: 0, // Prix stables
        costVariation: 0, // Coûts stables
      },
    },
    {
      type: "pessimiste",
      label: "Scénario Pessimiste",
      projections: [],
      assumptions: {
        productionRate: 0.7, // 70% de production
        mortalityRate: 0.08, // 8% de mortalité
        priceVariation: -0.1, // -10% sur les prix
        costVariation: 0.1, // +10% sur les coûts
      },
    },
  ]

  scenarios.forEach((scenario) => {
    let cumulativeProfit = -initialInvestment

    for (let year = 1; year <= 5; year++) {
      const baseRevenue = calculateAnnualRevenue(animals, scenario.assumptions.productionRate)
      const revenue = baseRevenue * (1 + scenario.assumptions.priceVariation)

      const operatingCosts = calculateAnnualCosts(animals, scenario.assumptions.costVariation)

      const netProfit = revenue - operatingCosts
      cumulativeProfit += netProfit

      const roi = (cumulativeProfit / initialInvestment) * 100

      scenario.projections.push({
        year,
        revenue,
        operatingCosts,
        netProfit,
        cumulativeProfit,
        roi,
      })
    }
  })

  return scenarios
}
