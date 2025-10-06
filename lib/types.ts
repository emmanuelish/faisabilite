// Types pour l'application d'étude de faisabilité

export type AnimalType = "poulets" | "bovins" | "porcs" | "caprins" | "ovins"

export type ScenarioType = "optimiste" | "realiste" | "pessimiste"

export interface Animal {
  type: AnimalType
  quantity: number
}

export interface PersonalInfo {
  name: string
  email: string
  phone: string
}

export interface ProjectInfo {
  projectName: string
  location: string
  startDate: string
  animals: Animal[]
}

export interface SurfaceCalculation {
  totalArea: number // m²
  buildingArea: number
  outdoorArea: number
  storageArea: number
  breakdown: {
    [key in AnimalType]?: {
      indoorSpace: number
      outdoorSpace: number
      quantity: number
    }
  }
}

export interface BudgetCalculation {
  totalBudget: number
  infrastructure: number
  equipment: number
  initialStock: number
  workingCapital: number
  breakdown: {
    buildings: number
    fencing: number
    waterSystem: number
    feedingEquipment: number
    animals: number
    feed: number
    veterinary: number
    other: number
  }
}

export interface MaterialItem {
  name: string
  quantity: number
  unit: string
  unitPrice: number
  totalPrice: number
  category: string
}

export interface VaccinationSchedule {
  animalType: AnimalType
  vaccines: {
    name: string
    ageOrPeriod: string
    frequency: string
    costPerAnimal: number
  }[]
}

export interface FeedRequirements {
  animalType: AnimalType
  dailyPerAnimal: number // kg
  monthlyTotal: number
  annualTotal: number
  estimatedMonthlyCost: number
  estimatedAnnualCost: number
}

export interface ResourceNeeds {
  water: {
    dailyLiters: number
    monthlyLiters: number
    estimatedMonthlyCost: number
  }
  electricity: {
    estimatedMonthlyKwh: number
    estimatedMonthlyCost: number
  }
}

export interface StaffingNeeds {
  fullTimeWorkers: number
  partTimeWorkers: number
  estimatedMonthlySalary: number
  estimatedAnnualSalary: number
}

export interface FinancialProjection {
  year: number
  revenue: number
  operatingCosts: number
  netProfit: number
  cumulativeProfit: number
  roi: number // %
}

export interface Scenario {
  type: ScenarioType
  label: string
  projections: FinancialProjection[]
  assumptions: {
    productionRate: number // %
    mortalityRate: number // %
    priceVariation: number // %
    costVariation: number // %
  }
}

export interface CalculationResults {
  surface: SurfaceCalculation
  budget: BudgetCalculation
  materials: MaterialItem[]
  vaccinations: VaccinationSchedule[]
  feed: FeedRequirements[]
  resources: ResourceNeeds
  staffing: StaffingNeeds
  scenarios: Scenario[]
}

export interface Project {
  id?: string
  createdAt?: string
  updatedAt?: string
  personalInfo: PersonalInfo
  projectInfo: ProjectInfo
  calculationResults?: CalculationResults
  status?: "draft" | "completed"
}
