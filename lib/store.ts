import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { PersonalInfo, ProjectInfo, CalculationResults, ScenarioType, Project } from "./types"

interface FarmFeasibilityStore {
  // Current project data
  currentProject: Project | null

  // Form step
  currentStep: number

  // Selected scenario for viewing
  selectedScenario: ScenarioType

  // 3D visualization state
  show3DView: boolean

  // Loading states
  isCalculating: boolean
  isSaving: boolean
  isExporting: boolean

  // Actions
  setPersonalInfo: (info: PersonalInfo) => void
  setProjectInfo: (info: ProjectInfo) => void
  setCalculationResults: (results: CalculationResults) => void
  setCurrentStep: (step: number) => void
  setSelectedScenario: (scenario: ScenarioType) => void
  setShow3DView: (show: boolean) => void
  setIsCalculating: (loading: boolean) => void
  setIsSaving: (loading: boolean) => void
  setIsExporting: (loading: boolean) => void

  // Project management
  loadProject: (project: Project) => void
  resetProject: () => void

  // Computed values
  isFormComplete: () => boolean
  hasResults: () => boolean
}

const initialState = {
  currentProject: null,
  currentStep: 1,
  selectedScenario: "realiste" as ScenarioType,
  show3DView: false,
  isCalculating: false,
  isSaving: false,
  isExporting: false,
}

export const useFarmStore = create<FarmFeasibilityStore>()(
  persist(
    (set, get) => ({
      ...initialState,

      setPersonalInfo: (info) =>
        set((state) => ({
          currentProject: {
            ...state.currentProject,
            personalInfo: info,
          } as Project,
        })),

      setProjectInfo: (info) =>
        set((state) => ({
          currentProject: {
            ...state.currentProject,
            projectInfo: info,
          } as Project,
        })),

      setCalculationResults: (results) =>
        set((state) => ({
          currentProject: {
            ...state.currentProject,
            calculationResults: results,
            status: "completed",
          } as Project,
        })),

      setCurrentStep: (step) => set({ currentStep: step }),

      setSelectedScenario: (scenario) => set({ selectedScenario: scenario }),

      setShow3DView: (show) => set({ show3DView: show }),

      setIsCalculating: (loading) => set({ isCalculating: loading }),

      setIsSaving: (loading) => set({ isSaving: loading }),

      setIsExporting: (loading) => set({ isExporting: loading }),

      loadProject: (project) =>
        set({
          currentProject: project,
          currentStep: project.calculationResults ? 3 : 2,
        }),

      resetProject: () => set(initialState),

      isFormComplete: () => {
        const { currentProject } = get()
        if (!currentProject) return false

        const { personalInfo, projectInfo } = currentProject

        return !!(
          personalInfo?.name &&
          personalInfo?.email &&
          projectInfo?.projectName &&
          projectInfo?.location &&
          projectInfo?.startDate &&
          projectInfo?.animals?.length > 0
        )
      },

      hasResults: () => {
        const { currentProject } = get()
        return !!currentProject?.calculationResults
      },
    }),
    {
      name: "farm-feasibility-storage",
      partialize: (state) => ({
        currentProject: state.currentProject,
        currentStep: state.currentStep,
        selectedScenario: state.selectedScenario,
      }),
    },
  ),
)
