"use client"

import { useFarmStore } from "@/lib/store"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, Trash2 } from "lucide-react"
import type { Animal, AnimalType } from "@/lib/types"

interface ProjectInfoStepProps {
  errors: Record<string, string>
  setErrors: (errors: Record<string, string>) => void
}

const animalTypes: { value: AnimalType; label: string }[] = [
  { value: "poulets", label: "Poulets" },
  { value: "bovins", label: "Bovins" },
  { value: "porcs", label: "Porcs" },
  { value: "caprins", label: "Caprins" },
  { value: "ovins", label: "Ovins" },
]

export function ProjectInfoStep({ errors, setErrors }: ProjectInfoStepProps) {
  const { currentProject, setProjectInfo } = useFarmStore()
  const projectInfo = currentProject?.projectInfo || {
    projectName: "",
    location: "",
    startDate: "",
    animals: [],
  }

  const handleChange = (field: string, value: string | Animal[]) => {
    setProjectInfo({
      ...projectInfo,
      [field]: value,
    })
    // Clear error for this field
    if (errors[field]) {
      const newErrors = { ...errors }
      delete newErrors[field]
      setErrors(newErrors)
    }
  }

  const addAnimal = () => {
    const newAnimals = [...projectInfo.animals, { type: "poulets" as AnimalType, quantity: 100 }]
    handleChange("animals", newAnimals)
  }

  const removeAnimal = (index: number) => {
    const newAnimals = projectInfo.animals.filter((_, i) => i !== index)
    handleChange("animals", newAnimals)
  }

  const updateAnimal = (index: number, field: keyof Animal, value: any) => {
    const newAnimals = [...projectInfo.animals]
    newAnimals[index] = { ...newAnimals[index], [field]: value }
    handleChange("animals", newAnimals)
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="projectName">
          Nom du projet <span className="text-destructive">*</span>
        </Label>
        <Input
          id="projectName"
          type="text"
          placeholder="Ferme avicole de la Vallée"
          value={projectInfo.projectName}
          onChange={(e) => handleChange("projectName", e.target.value)}
          className={errors.projectName ? "border-destructive" : ""}
        />
        {errors.projectName && <p className="text-sm text-destructive">{errors.projectName}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="location">
          Localisation <span className="text-destructive">*</span>
        </Label>
        <Input
          id="location"
          type="text"
          placeholder="Région, Ville, Pays"
          value={projectInfo.location}
          onChange={(e) => handleChange("location", e.target.value)}
          className={errors.location ? "border-destructive" : ""}
        />
        {errors.location && <p className="text-sm text-destructive">{errors.location}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="startDate">
          Date de démarrage prévue <span className="text-destructive">*</span>
        </Label>
        <Input
          id="startDate"
          type="date"
          value={projectInfo.startDate}
          onChange={(e) => handleChange("startDate", e.target.value)}
          className={errors.startDate ? "border-destructive" : ""}
        />
        {errors.startDate && <p className="text-sm text-destructive">{errors.startDate}</p>}
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <Label>
            Types d'animaux <span className="text-destructive">*</span>
          </Label>
          <Button type="button" variant="outline" size="sm" onClick={addAnimal}>
            <Plus className="mr-2 h-4 w-4" />
            Ajouter un type
          </Button>
        </div>

        {projectInfo.animals.length === 0 && (
          <Card className="border-dashed p-8 text-center">
            <p className="text-sm text-muted-foreground">
              Aucun animal ajouté. Cliquez sur "Ajouter un type" pour commencer.
            </p>
          </Card>
        )}

        <div className="space-y-3">
          {projectInfo.animals.map((animal, index) => (
            <Card key={index} className="p-4">
              <div className="flex items-end gap-3">
                <div className="flex-1 space-y-2">
                  <Label htmlFor={`animal-type-${index}`}>Type d'animal</Label>
                  <Select
                    value={animal.type}
                    onValueChange={(value) => updateAnimal(index, "type", value as AnimalType)}
                  >
                    <SelectTrigger id={`animal-type-${index}`}>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {animalTypes.map((type) => (
                        <SelectItem key={type.value} value={type.value}>
                          {type.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex-1 space-y-2">
                  <Label htmlFor={`animal-quantity-${index}`}>Quantité</Label>
                  <Input
                    id={`animal-quantity-${index}`}
                    type="number"
                    min="1"
                    value={animal.quantity}
                    onChange={(e) => updateAnimal(index, "quantity", Number.parseInt(e.target.value) || 0)}
                  />
                </div>

                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={() => removeAnimal(index)}
                  className="text-destructive hover:bg-destructive hover:text-destructive-foreground"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {errors.animals && <p className="text-sm text-destructive">{errors.animals}</p>}
      </div>
    </div>
  )
}
