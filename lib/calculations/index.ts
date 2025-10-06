import type { Animal, CalculationResults } from "../types"
import { calculateSurface } from "./surface"
import { calculateBudget } from "./budget"
import { calculateMaterials } from "./materials"
import { calculateVaccinations } from "./vaccinations"
import { calculateFeedRequirements } from "./feed"
import { calculateResourceNeeds } from "./resources"
import { calculateStaffingNeeds } from "./staffing"
import { calculateScenarios } from "./scenarios"

export function performCalculations(animals: Animal[]): CalculationResults {
  console.log("[v0] Starting calculations for animals:", animals)

  const surface = calculateSurface(animals)
  console.log("[v0] Surface calculated:", surface)

  const budget = calculateBudget(animals)
  console.log("[v0] Budget calculated:", budget)

  const materials = calculateMaterials(animals)
  console.log("[v0] Materials calculated:", materials.length, "items")

  const vaccinations = calculateVaccinations(animals)
  console.log("[v0] Vaccinations calculated")

  const feed = calculateFeedRequirements(animals)
  console.log("[v0] Feed requirements calculated")

  const resources = calculateResourceNeeds(animals)
  console.log("[v0] Resource needs calculated")

  const staffing = calculateStaffingNeeds(animals)
  console.log("[v0] Staffing needs calculated")

  const scenarios = calculateScenarios(animals)
  console.log("[v0] Financial scenarios calculated")

  return {
    surface,
    budget,
    materials,
    vaccinations,
    feed,
    resources,
    staffing,
    scenarios,
  }
}

export * from "./surface"
export * from "./budget"
export * from "./materials"
export * from "./vaccinations"
export * from "./feed"
export * from "./resources"
export * from "./staffing"
export * from "./scenarios"
