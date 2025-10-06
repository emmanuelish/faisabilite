import type { Animal, MaterialItem } from "../types"
import { ANIMAL_DEFAULTS } from "./constants"
import { calculateSurface } from "./surface"

export function calculateMaterials(animals: Animal[]): MaterialItem[] {
  const materials: MaterialItem[] = []
  const surface = calculateSurface(animals)

  // Matériaux de construction
  materials.push({
    name: "Tôles ondulées (toiture)",
    quantity: Math.ceil(surface.buildingArea / 2),
    unit: "pièces",
    unitPrice: 25,
    totalPrice: Math.ceil(surface.buildingArea / 2) * 25,
    category: "Construction",
  })

  materials.push({
    name: "Parpaings",
    quantity: Math.ceil(surface.buildingArea * 15),
    unit: "unités",
    unitPrice: 1.5,
    totalPrice: Math.ceil(surface.buildingArea * 15) * 1.5,
    category: "Construction",
  })

  materials.push({
    name: "Ciment",
    quantity: Math.ceil(surface.buildingArea / 10),
    unit: "sacs 50kg",
    unitPrice: 8,
    totalPrice: Math.ceil(surface.buildingArea / 10) * 8,
    category: "Construction",
  })

  materials.push({
    name: "Bois de charpente",
    quantity: Math.ceil(surface.buildingArea / 5),
    unit: "m³",
    unitPrice: 450,
    totalPrice: Math.ceil(surface.buildingArea / 5) * 450,
    category: "Construction",
  })

  // Clôtures
  const perimeter = Math.sqrt(surface.outdoorArea) * 4
  materials.push({
    name: "Grillage métallique",
    quantity: Math.ceil(perimeter),
    unit: "mètres",
    unitPrice: 12,
    totalPrice: Math.ceil(perimeter) * 12,
    category: "Clôture",
  })

  materials.push({
    name: "Poteaux de clôture",
    quantity: Math.ceil(perimeter / 3),
    unit: "unités",
    unitPrice: 8,
    totalPrice: Math.ceil(perimeter / 3) * 8,
    category: "Clôture",
  })

  // Système d'eau
  materials.push({
    name: "Réservoir d'eau",
    quantity: 2,
    unit: "unités (1000L)",
    unitPrice: 800,
    totalPrice: 1600,
    category: "Eau",
  })

  materials.push({
    name: "Tuyauterie PVC",
    quantity: Math.ceil(perimeter / 2),
    unit: "mètres",
    unitPrice: 5,
    totalPrice: Math.ceil(perimeter / 2) * 5,
    category: "Eau",
  })

  // Équipements spécifiques par type d'animal
  animals.forEach((animal) => {
    const defaults = ANIMAL_DEFAULTS[animal.type]

    materials.push({
      name: `Mangeoires pour ${animal.type}`,
      quantity: Math.ceil(animal.quantity / 20),
      unit: "unités",
      unitPrice: 50,
      totalPrice: Math.ceil(animal.quantity / 20) * 50,
      category: "Équipement",
    })

    materials.push({
      name: `Abreuvoirs pour ${animal.type}`,
      quantity: Math.ceil(animal.quantity / 25),
      unit: "unités",
      unitPrice: 40,
      totalPrice: Math.ceil(animal.quantity / 25) * 40,
      category: "Équipement",
    })
  })

  return materials
}
