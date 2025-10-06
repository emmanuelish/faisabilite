// Paramètres par défaut pour chaque type d'animal
export const ANIMAL_DEFAULTS = {
  poulets: {
    indoorSpacePerAnimal: 0.15, // m² par animal
    outdoorSpacePerAnimal: 1.0, // m² par animal
    costPerAnimal: 5, // EUR
    dailyFeedPerAnimal: 0.12, // kg
    feedCostPerKg: 0.35, // EUR
    dailyWaterPerAnimal: 0.25, // litres
    productionCycleMonths: 2,
    eggsPerYear: 280,
    eggPrice: 0.25, // EUR
    mortalityRate: 0.05, // 5%
  },
  bovins: {
    indoorSpacePerAnimal: 10, // m²
    outdoorSpacePerAnimal: 100, // m²
    costPerAnimal: 1500, // EUR
    dailyFeedPerAnimal: 15, // kg
    feedCostPerKg: 0.25, // EUR
    dailyWaterPerAnimal: 60, // litres
    productionCycleMonths: 24,
    milkPerDay: 25, // litres
    milkPrice: 0.4, // EUR
    mortalityRate: 0.02, // 2%
  },
  porcs: {
    indoorSpacePerAnimal: 2, // m²
    outdoorSpacePerAnimal: 8, // m²
    costPerAnimal: 80, // EUR
    dailyFeedPerAnimal: 2.5, // kg
    feedCostPerKg: 0.3, // EUR
    dailyWaterPerAnimal: 8, // litres
    productionCycleMonths: 6,
    weightAtSale: 110, // kg
    pricePerKg: 1.8, // EUR
    mortalityRate: 0.03, // 3%
  },
  caprins: {
    indoorSpacePerAnimal: 3, // m²
    outdoorSpacePerAnimal: 20, // m²
    costPerAnimal: 200, // EUR
    dailyFeedPerAnimal: 2, // kg
    feedCostPerKg: 0.28, // EUR
    dailyWaterPerAnimal: 5, // litres
    productionCycleMonths: 12,
    milkPerDay: 3, // litres
    milkPrice: 0.8, // EUR
    mortalityRate: 0.04, // 4%
  },
  ovins: {
    indoorSpacePerAnimal: 2.5, // m²
    outdoorSpacePerAnimal: 15, // m²
    costPerAnimal: 150, // EUR
    dailyFeedPerAnimal: 1.5, // kg
    feedCostPerKg: 0.27, // EUR
    dailyWaterPerAnimal: 4, // litres
    productionCycleMonths: 12,
    woolPerYear: 4, // kg
    woolPrice: 8, // EUR per kg
    meatPrice: 6, // EUR per kg
    mortalityRate: 0.03, // 3%
  },
} as const

// Coûts d'infrastructure de base
export const INFRASTRUCTURE_COSTS = {
  buildingCostPerM2: 250, // EUR/m²
  fencingCostPerM: 15, // EUR/m
  waterSystemBase: 5000, // EUR
  electricitySystemBase: 3000, // EUR
  storageAreaCostPerM2: 150, // EUR/m²
}

// Ratios de calcul
export const CALCULATION_RATIOS = {
  storageAreaRatio: 0.15, // 15% de la surface totale
  workingCapitalMonths: 3, // 3 mois de fonds de roulement
  staffPerAnimals: {
    poulets: 1000, // 1 employé pour 1000 poulets
    bovins: 50, // 1 employé pour 50 bovins
    porcs: 200, // 1 employé pour 200 porcs
    caprins: 100, // 1 employé pour 100 caprins
    ovins: 150, // 1 employé pour 150 ovins
  },
  monthlyWagePerWorker: 2000, // EUR
}

// Vaccinations par type d'animal
export const VACCINATION_SCHEDULES = {
  poulets: [
    { name: "Marek", ageOrPeriod: "1 jour", frequency: "Une fois", costPerAnimal: 0.15 },
    { name: "Newcastle", ageOrPeriod: "10-14 jours", frequency: "Tous les 3 mois", costPerAnimal: 0.1 },
    { name: "Gumboro", ageOrPeriod: "14-21 jours", frequency: "Une fois", costPerAnimal: 0.12 },
  ],
  bovins: [
    { name: "Fièvre aphteuse", ageOrPeriod: "3 mois", frequency: "Annuelle", costPerAnimal: 15 },
    { name: "Brucellose", ageOrPeriod: "4-8 mois", frequency: "Une fois", costPerAnimal: 20 },
    { name: "Charbon", ageOrPeriod: "6 mois", frequency: "Annuelle", costPerAnimal: 12 },
  ],
  porcs: [
    { name: "Rouget", ageOrPeriod: "8 semaines", frequency: "Annuelle", costPerAnimal: 8 },
    { name: "Parvovirose", ageOrPeriod: "6 mois", frequency: "Annuelle", costPerAnimal: 10 },
    { name: "Peste porcine", ageOrPeriod: "2 mois", frequency: "Tous les 6 mois", costPerAnimal: 12 },
  ],
  caprins: [
    { name: "Entérotoxémie", ageOrPeriod: "2 mois", frequency: "Annuelle", costPerAnimal: 6 },
    { name: "Pasteurellose", ageOrPeriod: "3 mois", frequency: "Annuelle", costPerAnimal: 8 },
    { name: "Fièvre Q", ageOrPeriod: "4 mois", frequency: "Annuelle", costPerAnimal: 10 },
  ],
  ovins: [
    { name: "Entérotoxémie", ageOrPeriod: "2 mois", frequency: "Annuelle", costPerAnimal: 5 },
    { name: "Pasteurellose", ageOrPeriod: "3 mois", frequency: "Annuelle", costPerAnimal: 7 },
    { name: "Clavelée", ageOrPeriod: "4 mois", frequency: "Tous les 3 ans", costPerAnimal: 4 },
  ],
}
