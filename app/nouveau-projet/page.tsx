"use client";

import { useState } from "react";
import { useFarmStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  User,
  Settings,
  Sparkles,
  FileText,
  MapPin,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { PersonalInfoStep } from "@/components/forms/personal-info-step";
import { ProjectInfoStep } from "@/components/forms/project-info-step";

const steps = [
  {
    number: 1,
    title: "Informations personnelles",
    description: "Vos coordonnées et informations de contact",
    icon: User,
    color: "from-blue-500 to-blue-600",
  },
  {
    number: 2,
    title: "Paramètres du projet",
    description: "Détails de votre élevage et objectifs",
    icon: Settings,
    color: "from-emerald-500 to-emerald-600",
  },
];

export default function NewProjectPage() {
  const router = useRouter();
  const { currentStep, setCurrentStep, isFormComplete } = useFarmStore();
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleNext = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
      setErrors({});
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      setErrors({});
    }
  };

  const handleSubmit = () => {
    if (isFormComplete()) {
      router.push("/calcul");
    }
  };

  const progress = (currentStep / steps.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-950 dark:via-blue-950/20 dark:to-indigo-950/20">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiM2MzY2RjEiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] bg-repeat" />
      </div>

      {/* Header */}
      <header className="relative border-b border-white/20 bg-white/80 backdrop-blur-sm dark:bg-gray-900/80">
        <div className="container mx-auto px-4 py-6">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100 transition-colors duration-200"
          >
            <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1" />
            Retour à l'accueil
          </Link>
        </div>
      </header>

      <div className="relative container mx-auto px-4 py-12">
        <div className="mx-auto max-w-5xl">
          {/* Hero Section */}
          <div className="mb-12 text-center">
            <div className="relative inline-block mb-6">
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full blur-lg opacity-20 animate-pulse" />
              <div className="relative bg-gradient-to-r from-blue-500 to-indigo-600 p-4 rounded-full">
                <FileText className="h-8 w-8 text-white" />
              </div>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent mb-4">
              Nouveau projet
            </h1>
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Créez votre étude de faisabilité agricole en quelques étapes
              simples
            </p>
          </div>

          {/* Progress Section */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Étape {currentStep} sur {steps.length}
              </span>
              <span className="text-sm text-gray-500 dark:text-gray-500">
                {Math.round(progress)}% complété
              </span>
            </div>
            <Progress
              value={progress}
              className="h-2 bg-gray-200 dark:bg-gray-700"
            />
          </div>

          {/* Enhanced Progress Steps */}
          <div className="mb-12">
            <div className="flex items-center justify-between">
              {steps.map((step, index) => {
                const Icon = step.icon;
                const isActive = currentStep === step.number;
                const isCompleted = currentStep > step.number;
                const isPending = currentStep < step.number;

                return (
                  <div key={step.number} className="flex flex-1 items-center">
                    <div className="flex items-center gap-4">
                      <div className="relative">
                        <div
                          className={`flex h-12 w-12 items-center justify-center rounded-full border-2 font-semibold transition-all duration-300 ${
                            isCompleted
                              ? "border-green-500 bg-green-500 text-white shadow-lg"
                              : isActive
                              ? `border-blue-500 bg-gradient-to-r ${step.color} text-white shadow-lg scale-110`
                              : "border-gray-300 bg-white dark:bg-gray-800 text-gray-400 dark:text-gray-500"
                          }`}
                        >
                          {isCompleted ? (
                            <Check className="h-6 w-6" />
                          ) : (
                            <Icon className="h-6 w-6" />
                          )}
                        </div>
                        {isActive && (
                          <div
                            className={`absolute -inset-2 bg-gradient-to-r ${step.color} rounded-full blur-md opacity-30 animate-pulse`}
                          />
                        )}
                      </div>

                      <div className="hidden md:block min-w-0 flex-1">
                        <div
                          className={`text-sm font-semibold transition-colors duration-300 ${
                            isActive || isCompleted
                              ? "text-gray-900 dark:text-gray-100"
                              : "text-gray-500 dark:text-gray-400"
                          }`}
                        >
                          {step.title}
                        </div>
                        <div className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                          {step.description}
                        </div>
                      </div>
                    </div>

                    {index < steps.length - 1 && (
                      <div
                        className={`mx-6 h-0.5 flex-1 transition-all duration-500 ${
                          isCompleted
                            ? "bg-green-500"
                            : isActive
                            ? "bg-gradient-to-r from-blue-500 to-blue-300"
                            : "bg-gray-300 dark:bg-gray-600"
                        }`}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Enhanced Form Card */}
          <Card className="relative overflow-hidden border-0 bg-white/80 backdrop-blur-sm shadow-2xl">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-400/5 to-indigo-500/5 rounded-full -translate-y-32 translate-x-32" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-purple-400/5 to-pink-500/5 rounded-full translate-y-24 -translate-x-24" />

            <div className="relative p-8 md:p-12">
              {/* Step Header */}
              <div className="mb-8 text-center">
                <div className="relative inline-block mb-4">
                  <div
                    className={`absolute -inset-4 bg-gradient-to-r ${
                      steps[currentStep - 1].color
                    } rounded-full blur-lg opacity-20 animate-pulse`}
                  />
                  <div
                    className={`relative bg-gradient-to-r ${
                      steps[currentStep - 1].color
                    } p-3 rounded-full`}
                  >
                    {(() => {
                      const Icon = steps[currentStep - 1].icon;
                      return <Icon className="h-6 w-6 text-white" />;
                    })()}
                  </div>
                </div>

                <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                  {steps[currentStep - 1].title}
                </h2>
                <p className="text-lg text-gray-600 dark:text-gray-300">
                  {steps[currentStep - 1].description}
                </p>
              </div>

              {/* Step Content */}
              <div className="space-y-8">
                {currentStep === 1 && (
                  <PersonalInfoStep errors={errors} setErrors={setErrors} />
                )}
                {currentStep === 2 && (
                  <ProjectInfoStep errors={errors} setErrors={setErrors} />
                )}
              </div>

              {/* Enhanced Navigation Buttons */}
              <div className="mt-12 flex items-center justify-between gap-6">
                <Button
                  variant="outline"
                  onClick={handleBack}
                  disabled={currentStep === 1}
                  className="border-2 border-gray-300 hover:border-blue-500 hover:text-blue-600 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  size="lg"
                >
                  <ArrowLeft className="mr-2 h-5 w-5" />
                  Précédent
                </Button>

                {currentStep < steps.length ? (
                  <Button
                    onClick={handleNext}
                    className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
                    size="lg"
                  >
                    Suivant
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                ) : (
                  <Button
                    onClick={handleSubmit}
                    disabled={!isFormComplete()}
                    className="bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                    size="lg"
                  >
                    <Sparkles className="mr-2 h-5 w-5" />
                    Calculer la faisabilité
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                )}
              </div>

              {/* Help Text */}
              <div className="mt-8 text-center">
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  💡 Tous les champs marqués d'un astérisque (*) sont
                  obligatoires
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
