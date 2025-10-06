"use client"

import { useFarmStore } from "@/lib/store"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface PersonalInfoStepProps {
  errors: Record<string, string>
  setErrors: (errors: Record<string, string>) => void
}

export function PersonalInfoStep({ errors, setErrors }: PersonalInfoStepProps) {
  const { currentProject, setPersonalInfo } = useFarmStore()
  const personalInfo = currentProject?.personalInfo || {
    name: "",
    email: "",
    phone: "",
  }

  const handleChange = (field: string, value: string) => {
    setPersonalInfo({
      ...personalInfo,
      [field]: value,
    })
    // Clear error for this field
    if (errors[field]) {
      const newErrors = { ...errors }
      delete newErrors[field]
      setErrors(newErrors)
    }
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="name">
          Nom complet <span className="text-destructive">*</span>
        </Label>
        <Input
          id="name"
          type="text"
          placeholder="Jean Dupont"
          value={personalInfo.name}
          onChange={(e) => handleChange("name", e.target.value)}
          className={errors.name ? "border-destructive" : ""}
        />
        {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">
          Email <span className="text-destructive">*</span>
        </Label>
        <Input
          id="email"
          type="email"
          placeholder="jean.dupont@example.com"
          value={personalInfo.email}
          onChange={(e) => handleChange("email", e.target.value)}
          className={errors.email ? "border-destructive" : ""}
        />
        {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="phone">Téléphone</Label>
        <Input
          id="phone"
          type="tel"
          placeholder="+33 6 12 34 56 78"
          value={personalInfo.phone}
          onChange={(e) => handleChange("phone", e.target.value)}
        />
        <p className="text-xs text-muted-foreground">Optionnel</p>
      </div>
    </div>
  )
}
