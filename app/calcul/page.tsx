"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useFarmStore } from "@/lib/store";
import { performCalculations } from "@/lib/calculations";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  Loader2,
  CheckCircle2,
  Calculator,
  TrendingUp,
  MapPin,
  Building2,
} from "lucide-react";

export default function CalculationPage() {
  const router = useRouter();
  const {
    currentProject,
    setCalculationResults,
    setIsCalculating,
    isFormComplete,
  } = useFarmStore();
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);

  const calculationSteps = [
    {
      id: "surfaces",
      title: "Calcul des surfaces recommandées",
      description: "Analyse des besoins en espace pour vos animaux",
      icon: MapPin,
      duration: 500,
    },
    {
      id: "budget",
      title: "Estimation du budget initial",
      description: "Calcul des coûts d'investissement et d'équipement",
      icon: Calculator,
      duration: 600,
    },
    {
      id: "financial",
      title: "Génération des projections financières",
      description: "Analyse de rentabilité et projections sur 5 ans",
      icon: TrendingUp,
      duration: 700,
    },
    {
      id: "visualization",
      title: "Préparation de la visualisation 3D",
      description: "Création du modèle 3D de votre ferme",
      icon: Building2,
      duration: 400,
    },
  ];

  useEffect(() => {
    // Vérifier que le formulaire est complet
    if (!isFormComplete() || !currentProject?.projectInfo.animals) {
      router.push("/nouveau-projet");
      return;
    }

    // Effectuer les calculs
    const runCalculations = async () => {
      setIsCalculating(true);

      // Simuler les étapes de calcul avec progression
      for (let i = 0; i < calculationSteps.length; i++) {
        setCurrentStep(i);
        setProgress((i / calculationSteps.length) * 100);

        // Attendre la durée de chaque étape
        await new Promise((resolve) =>
          setTimeout(resolve, calculationSteps[i].duration)
        );
      }

      // Finaliser la progression
      setProgress(100);
      await new Promise((resolve) => setTimeout(resolve, 300));

      try {
        const results = performCalculations(currentProject.projectInfo.animals);
        setCalculationResults(results);
        setIsCalculating(false);

        // Rediriger vers le dashboard des résultats
        router.push("/resultats");
      } catch (error) {
        console.error("[v0] Calculation error:", error);
        setIsCalculating(false);
      }
    };

    runCalculations();
  }, [
    currentProject,
    isFormComplete,
    router,
    setCalculationResults,
    setIsCalculating,
  ]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 dark:from-emerald-950/20 dark:via-teal-950/20 dark:to-cyan-950/20">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-40">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMwNTk2NjkiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] bg-repeat" />
      </div>

      <div className="relative flex min-h-screen items-center justify-center p-4">
        <Card className="w-full max-w-2xl border-0 bg-white/80 backdrop-blur-sm shadow-2xl dark:bg-gray-900/80">
          <div className="p-8 md:p-12">
            {/* Header */}
            <div className="text-center mb-8">
              <div className="relative inline-block">
                <div className="absolute -inset-4 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full blur-lg opacity-20 animate-pulse" />
                <div className="relative bg-gradient-to-r from-emerald-500 to-teal-600 p-4 rounded-full">
                  <Loader2 className="h-8 w-8 animate-spin text-white" />
                </div>
              </div>

              <h1 className="mt-6 text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                Analyse en cours
              </h1>
              <p className="mt-3 text-lg text-gray-600 dark:text-gray-300">
                Nous analysons vos paramètres et générons votre étude de
                faisabilité complète
              </p>
            </div>

            {/* Progress Bar */}
            <div className="mb-8">
              <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mb-2">
                <span>Progression</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <Progress
                value={progress}
                className="h-3 bg-gray-200 dark:bg-gray-700"
              />
            </div>

            {/* Calculation Steps */}
            <div className="space-y-4">
              {calculationSteps.map((step, index) => {
                const Icon = step.icon;
                const isActive = index === currentStep;
                const isCompleted = index < currentStep;
                const isPending = index > currentStep;

                return (
                  <div
                    key={step.id}
                    className={`relative flex items-start gap-4 p-4 rounded-xl transition-all duration-500 ${
                      isActive
                        ? "bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-950/30 dark:to-teal-950/30 border border-emerald-200 dark:border-emerald-800 shadow-lg scale-[1.02]"
                        : isCompleted
                        ? "bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800"
                        : "bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700"
                    }`}
                  >
                    {/* Icon */}
                    <div
                      className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                        isActive
                          ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg animate-pulse"
                          : isCompleted
                          ? "bg-green-500 text-white"
                          : "bg-gray-300 dark:bg-gray-600 text-gray-500 dark:text-gray-400"
                      }`}
                    >
                      {isCompleted ? (
                        <CheckCircle2 className="h-5 w-5" />
                      ) : (
                        <Icon className="h-5 w-5" />
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <h3
                        className={`font-semibold transition-colors duration-300 ${
                          isActive
                            ? "text-emerald-700 dark:text-emerald-300"
                            : isCompleted
                            ? "text-green-700 dark:text-green-300"
                            : "text-gray-500 dark:text-gray-400"
                        }`}
                      >
                        {step.title}
                      </h3>
                      <p
                        className={`text-sm mt-1 transition-colors duration-300 ${
                          isActive
                            ? "text-emerald-600 dark:text-emerald-400"
                            : isCompleted
                            ? "text-green-600 dark:text-green-400"
                            : "text-gray-400 dark:text-gray-500"
                        }`}
                      >
                        {step.description}
                      </p>
                    </div>

                    {/* Loading indicator for active step */}
                    {isActive && (
                      <div className="flex-shrink-0">
                        <div className="flex space-x-1">
                          <div
                            className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce"
                            style={{ animationDelay: "0ms" }}
                          />
                          <div
                            className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce"
                            style={{ animationDelay: "150ms" }}
                          />
                          <div
                            className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce"
                            style={{ animationDelay: "300ms" }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Footer */}
            <div className="mt-8 text-center">
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Cette analyse peut prendre quelques instants. Veuillez
                patienter...
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
