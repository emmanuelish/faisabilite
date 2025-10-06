import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Calculator,
  FileText,
  Boxes,
  TrendingUp,
  ArrowRight,
  Sparkles,
  CheckCircle,
  MapPin,
  DollarSign,
  BarChart3,
  Users,
  Star,
  Play,
} from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-950 dark:via-blue-950/20 dark:to-indigo-950/20">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiM2MzY2RjEiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] bg-repeat" />
      </div>

      {/* Enhanced Header */}
      <header className="relative border-b border-white/20 bg-white/80 backdrop-blur-sm dark:bg-gray-900/80">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="absolute -inset-2 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full blur-lg opacity-20 animate-pulse" />
                <div className="relative bg-gradient-to-r from-blue-500 to-indigo-600 p-3 rounded-xl">
                  <Calculator className="h-6 w-6 text-white" />
                </div>
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  FermeFaisabilité
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Étude de faisabilité d'élevage
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Badge
                variant="secondary"
                className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300"
              >
                <Star className="h-3 w-3 mr-1" />
                Nouveau
              </Badge>
              <Link href="/nouveau-projet">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
                >
                  <Sparkles className="mr-2 h-4 w-4" />
                  Nouveau Projet
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Enhanced Hero Section */}
      <section className="relative container mx-auto px-4 py-20 md:py-32">
        <div className="mx-auto max-w-4xl text-center">
          {/* Hero Badge */}
          <div className="mb-8">
            <Badge
              variant="secondary"
              className="bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 px-4 py-2 text-sm"
            >
              <CheckCircle className="h-4 w-4 mr-2" />
              Solution professionnelle pour agriculteurs
            </Badge>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent mb-6 leading-tight">
            Calculez la faisabilité de votre projet d'élevage
          </h1>

          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
            Obtenez automatiquement les surfaces recommandées, le budget
            initial, les projections financières et une visualisation 3D de
            votre ferme en quelques minutes.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 sm:justify-center mb-16">
            <Link href="/nouveau-projet">
              <Button
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105 text-lg px-8 py-6"
              >
                <Play className="mr-2 h-5 w-5" />
                Commencer une étude
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/mes-projets">
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-gray-300 hover:border-blue-500 hover:text-blue-600 transition-all duration-200 text-lg px-8 py-6"
              >
                Mes projets
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                100+
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Projets analysés
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 dark:text-green-400">
                95%
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Précision des calculs
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 dark:text-purple-400">
                24h
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Temps d'analyse
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Features */}
      <section className="relative py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-6xl">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 dark:from-gray-100 dark:to-gray-400 bg-clip-text text-transparent mb-4">
                Fonctionnalités principales
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Tout ce dont vous avez besoin pour analyser la faisabilité de
                votre projet d'élevage
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              <Card className="group relative overflow-hidden border-0 bg-white/80 backdrop-blur-sm shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-400/10 to-blue-600/10 rounded-full -translate-y-16 translate-x-16" />
                <div className="relative p-8">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r from-blue-500 to-blue-600 text-white mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Calculator className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-3">
                    Calculs automatiques
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    Surface recommandée et budget initial calculés selon vos
                    paramètres avec une précision professionnelle
                  </p>
                </div>
              </Card>

              <Card className="group relative overflow-hidden border-0 bg-white/80 backdrop-blur-sm shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-green-400/10 to-green-600/10 rounded-full -translate-y-16 translate-x-16" />
                <div className="relative p-8">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r from-green-500 to-green-600 text-white mb-6 group-hover:scale-110 transition-transform duration-300">
                    <TrendingUp className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-3">
                    3 scénarios financiers
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    Projections optimistes, réalistes et pessimistes sur 5 ans
                    pour une analyse complète
                  </p>
                </div>
              </Card>

              <Card className="group relative overflow-hidden border-0 bg-white/80 backdrop-blur-sm shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-400/10 to-purple-600/10 rounded-full -translate-y-16 translate-x-16" />
                <div className="relative p-8">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r from-purple-500 to-purple-600 text-white mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Boxes className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-3">
                    Visualisation 3D
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    Aperçu interactif de votre ferme en trois dimensions pour
                    une meilleure planification
                  </p>
                </div>
              </Card>

              <Card className="group relative overflow-hidden border-0 bg-white/80 backdrop-blur-sm shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-orange-400/10 to-orange-600/10 rounded-full -translate-y-16 translate-x-16" />
                <div className="relative p-8">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r from-orange-500 to-orange-600 text-white mb-6 group-hover:scale-110 transition-transform duration-300">
                    <FileText className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-3">
                    Export PDF/DOCX
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    Rapports complets exportables pour vos démarches
                    administratives et financières
                  </p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced CTA Section */}
      <section className="relative py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <Card className="relative overflow-hidden border-0 bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-2xl">
              {/* Background decoration */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-32 translate-x-32" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-24 -translate-x-24" />

              <div className="relative p-12 md:p-16 text-center">
                <div className="mb-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-4">
                    <Sparkles className="h-8 w-8 text-white" />
                  </div>
                </div>

                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Prêt à lancer votre projet ?
                </h2>
                <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
                  Commencez votre étude de faisabilité en quelques minutes et
                  obtenez des résultats professionnels
                </p>

                <Link href="/nouveau-projet">
                  <Button
                    size="lg"
                    className="bg-white text-blue-600 hover:bg-blue-50 shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105 text-lg px-8 py-6"
                  >
                    <Play className="mr-2 h-5 w-5" />
                    Démarrer maintenant
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Enhanced Footer */}
      <footer className="relative border-t border-white/20 bg-white/80 backdrop-blur-sm dark:bg-gray-900/80 py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-r from-blue-500 to-indigo-600 p-2 rounded-lg">
                <Calculator className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 dark:text-gray-100">
                  FermeFaisabilité
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Solution professionnelle d'analyse
                </p>
              </div>
            </div>

            <div className="text-center md:text-right">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                © 2025 FermeFaisabilité. Tous droits réservés.
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                Fait avec ❤️ pour les agriculteurs
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
