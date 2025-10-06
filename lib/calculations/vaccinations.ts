import type { Animal, VaccinationSchedule } from "../types"
import { VACCINATION_SCHEDULES } from "./constants"

export function calculateVaccinations(animals: Animal[]): VaccinationSchedule[] {
  return animals.map((animal) => ({
    animalType: animal.type,
    vaccines: VACCINATION_SCHEDULES[animal.type],
  }))
}
