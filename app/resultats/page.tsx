"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useFarmStore } from "@/lib/store";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft,
  Boxes,
  MapPin,
  Calendar,
  TrendingUp,
  Download,
  Eye,
  BarChart3,
  DollarSign,
  Package,
  Settings,
  PieChart,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { OverviewSection } from "@/components/results/overview-section";
import { SurfaceSection } from "@/components/results/surface-section";
import { BudgetSection } from "@/components/results/budget-section";
import { MaterialsSection } from "@/components/results/materials-section";
import { OperationsSection } from "@/components/results/operations-section";
import { FinancialSection } from "@/components/results/financial-section";
import { FarmViewerModal } from "@/components/3d/farm-viewer-modal";
import { ExportDialog } from "@/components/export/export-dialog";

const tabConfig = [
  {
    value: "surface",
    label: "Surface",
    icon: MapPin,
    color: "from-blue-500 to-blue-600",
    description: "Aménagement et surfaces",
  },
  {
    value: "budget",
    label: "Budget",
    icon: DollarSign,
    color: "from-green-500 to-green-600",
    description: "Coûts et investissements",
  },
  {
    value: "materials",
    label: "Matériaux",
    icon: Package,
    color: "from-purple-500 to-purple-600",
    description: "Équipements et matériaux",
  },
  {
    value: "operations",
    label: "Opérations",
    icon: Settings,
    color: "from-orange-500 to-orange-600",
    description: "Maintenance et opérations",
  },
  {
    value: "financial",
    label: "Financier",
    icon: PieChart,
    color: "from-emerald-500 to-emerald-600",
    description: "Projections financières",
  },
];

export default function ResultsPage() {
  const router = useRouter();
  const { currentProject, hasResults, setShow3DView } = useFarmStore();

  useEffect(() => {
    if (!hasResults()) {
      router.push("/nouveau-projet");
    }
  }, [hasResults, router]);

  if (!currentProject?.calculationResults) {
    return null;
  }

  const { calculationResults } = currentProject;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-950 dark:via-blue-950/20 dark:to-indigo-950/20">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiM2MzY2RjEiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] bg-repeat" />
      </div>

      {/* Enhanced Header */}
      <header className="sticky top-0 z-10 border-b border-white/20 bg-white/80 backdrop-blur-sm dark:bg-gray-900/80 shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <Link
                href="/"
                className="group inline-flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100 transition-colors duration-200"
              >
                <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1" />
                Accueil
              </Link>

              <div className="h-6 w-px bg-gray-300 dark:bg-gray-600" />

              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="absolute -inset-2 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full blur-lg opacity-20 animate-pulse" />
                  <div className="relative bg-gradient-to-r from-blue-500 to-indigo-600 p-2 rounded-full">
                    <BarChart3 className="h-5 w-5 text-white" />
                  </div>
                </div>

                <div>
                  <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">
                    {currentProject.projectInfo.projectName}
                  </h1>
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                    <MapPin className="h-3 w-3" />
                    {currentProject.projectInfo.location}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Badge
                variant="secondary"
                className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300"
              >
                <TrendingUp className="h-3 w-3 mr-1" />
                Analyse terminée
              </Badge>

              <Button
                variant="outline"
                onClick={() => setShow3DView(true)}
                className="border-2 border-gray-300 hover:border-blue-500 hover:text-blue-600 transition-all duration-200"
              >
                <Eye className="mr-2 h-4 w-4" />
                Vue 3D
              </Button>

              <ExportDialog />
            </div>
          </div>
        </div>
      </header>

      <div className="relative container mx-auto px-4 py-12">
        <div className="mx-auto max-w-7xl">
          {/* Hero Section */}
          <div className="mb-12 text-center">
            <div className="relative inline-block mb-6">
              <div className="absolute -inset-4 bg-gradient-to-r from-emerald-400 to-green-500 rounded-full blur-lg opacity-20 animate-pulse" />
              <div className="relative bg-gradient-to-r from-emerald-500 to-green-600 p-4 rounded-full">
                <TrendingUp className="h-8 w-8 text-white" />
              </div>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600 bg-clip-text text-transparent mb-4">
              Résultats de l'analyse
            </h1>
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Votre étude de faisabilité agricole est prête. Explorez les
              résultats détaillés ci-dessous.
            </p>
          </div>

          {/* Overview Cards */}
          <div className="mb-12">
            <OverviewSection results={calculationResults} />
          </div>

          {/* Enhanced Tabs Section */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl border-0 overflow-hidden">
            <div className="p-8 border-b border-gray-200/50 dark:border-gray-700/50">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                    Analyse détaillée
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400 mt-1">
                    Explorez chaque aspect de votre projet agricole
                  </p>
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                  <Calendar className="h-4 w-4" />
                  Généré le {new Date().toLocaleDateString("fr-FR")}
                </div>
              </div>
            </div>

            <Tabs defaultValue="surface" className="w-full">
              <div className="px-8 pt-6">
                <TabsList className="grid w-full grid-cols-5 bg-gray-100/50 dark:bg-gray-800/50 p-1 rounded-xl">
                  {tabConfig.map((tab) => {
                    const Icon = tab.icon;
                    return (
                      <TabsTrigger
                        key={tab.value}
                        value={tab.value}
                        className="relative flex items-center gap-2 px-4 py-3 rounded-lg transition-all duration-200 data-[state=active]:bg-white data-[state=active]:shadow-lg data-[state=active]:text-gray-900 dark:data-[state=active]:bg-gray-900 dark:data-[state=active]:text-gray-100"
                      >
                        <div
                          className={`p-1 rounded-md bg-gradient-to-r ${tab.color} text-white`}
                        >
                          <Icon className="h-4 w-4" />
                        </div>
                        <span className="font-medium">{tab.label}</span>
                      </TabsTrigger>
                    );
                  })}
                </TabsList>
              </div>

              <div className="p-8">
                <TabsContent value="surface" className="mt-0">
                  <div className="mb-6">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg">
                        <MapPin className="h-5 w-5 text-white" />
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                        Aménagement et surfaces
                      </h3>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400">
                      Analyse des besoins en espace et recommandations
                      d'aménagement
                    </p>
                  </div>
                  <SurfaceSection surface={calculationResults.surface} />
                </TabsContent>

                <TabsContent value="budget" className="mt-0">
                  <div className="mb-6">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-gradient-to-r from-green-500 to-green-600 rounded-lg">
                        <DollarSign className="h-5 w-5 text-white" />
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                        Budget et investissements
                      </h3>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400">
                      Détail des coûts d'investissement et de fonctionnement
                    </p>
                  </div>
                  <BudgetSection budget={calculationResults.budget} />
                </TabsContent>

                <TabsContent value="materials" className="mt-0">
                  <div className="mb-6">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg">
                        <Package className="h-5 w-5 text-white" />
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                        Équipements et matériaux
                      </h3>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400">
                      Liste des équipements nécessaires et estimations de coûts
                    </p>
                  </div>
                  <MaterialsSection materials={calculationResults.materials} />
                </TabsContent>

                <TabsContent value="operations" className="mt-0">
                  <div className="mb-6">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg">
                        <Settings className="h-5 w-5 text-white" />
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                        Opérations et maintenance
                      </h3>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400">
                      Planification des opérations quotidiennes et maintenance
                    </p>
                  </div>
                  <OperationsSection
                    vaccinations={calculationResults.vaccinations}
                    feed={calculationResults.feed}
                    resources={calculationResults.resources}
                    staffing={calculationResults.staffing}
                  />
                </TabsContent>

                <TabsContent value="financial" className="mt-0">
                  <div className="mb-6">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-lg">
                        <PieChart className="h-5 w-5 text-white" />
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                        Projections financières
                      </h3>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400">
                      Analyse de rentabilité et projections sur 5 ans
                    </p>
                  </div>
                  <FinancialSection scenarios={calculationResults.scenarios} />
                </TabsContent>
              </div>
            </Tabs>
          </div>
        </div>
      </div>

      {/* 3D viewer modal */}
      <FarmViewerModal />
    </div>
  );
}
