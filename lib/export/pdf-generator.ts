import jsPDF from "jspdf"
import autoTable from "jspdf-autotable"
import type { Project } from "../types"

export async function generatePDF(project: Project): Promise<void> {
  console.log("[v0] Generating PDF report")

  const doc = new jsPDF()
  const { personalInfo, projectInfo, calculationResults } = project

  if (!calculationResults) {
    throw new Error("No calculation results available")
  }

  const formatNumber = (num: number) => new Intl.NumberFormat("fr-FR").format(Math.round(num))
  const formatCurrency = (num: number) =>
    new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" }).format(num)

  let yPosition = 20

  // Title
  doc.setFontSize(20)
  doc.setFont("helvetica", "bold")
  doc.text("ÉTUDE DE FAISABILITÉ", 105, yPosition, { align: "center" })
  yPosition += 10

  doc.setFontSize(16)
  doc.text(projectInfo.projectName, 105, yPosition, { align: "center" })
  yPosition += 15

  // Project Information
  doc.setFontSize(12)
  doc.setFont("helvetica", "bold")
  doc.text("INFORMATIONS DU PROJET", 20, yPosition)
  yPosition += 8

  doc.setFont("helvetica", "normal")
  doc.setFontSize(10)
  doc.text(`Porteur du projet: ${personalInfo.name}`, 20, yPosition)
  yPosition += 6
  doc.text(`Email: ${personalInfo.email}`, 20, yPosition)
  yPosition += 6
  if (personalInfo.phone) {
    doc.text(`Téléphone: ${personalInfo.phone}`, 20, yPosition)
    yPosition += 6
  }
  doc.text(`Localisation: ${projectInfo.location}`, 20, yPosition)
  yPosition += 6
  doc.text(`Date de démarrage: ${new Date(projectInfo.startDate).toLocaleDateString("fr-FR")}`, 20, yPosition)
  yPosition += 10

  // Animals
  doc.setFontSize(12)
  doc.setFont("helvetica", "bold")
  doc.text("TYPES D'ANIMAUX", 20, yPosition)
  yPosition += 8

  doc.setFont("helvetica", "normal")
  doc.setFontSize(10)
  projectInfo.animals.forEach((animal) => {
    doc.text(`• ${animal.type}: ${formatNumber(animal.quantity)} têtes`, 20, yPosition)
    yPosition += 6
  })
  yPosition += 5

  // Overview
  doc.setFontSize(12)
  doc.setFont("helvetica", "bold")
  doc.text("SYNTHÈSE", 20, yPosition)
  yPosition += 8

  doc.setFont("helvetica", "normal")
  doc.setFontSize(10)
  doc.text(`Surface totale recommandée: ${formatNumber(calculationResults.surface.totalArea)} m²`, 20, yPosition)
  yPosition += 6
  doc.text(`Budget initial estimé: ${formatCurrency(calculationResults.budget.totalBudget)}`, 20, yPosition)
  yPosition += 6
  doc.text(`Personnel requis: ${calculationResults.staffing.fullTimeWorkers} ETP`, 20, yPosition)
  yPosition += 10

  // New page for surface details
  doc.addPage()
  yPosition = 20

  doc.setFontSize(14)
  doc.setFont("helvetica", "bold")
  doc.text("DÉTAIL DES SURFACES", 20, yPosition)
  yPosition += 10

  autoTable(doc, {
    startY: yPosition,
    head: [["Catégorie", "Surface (m²)"]],
    body: [
      ["Bâtiments", formatNumber(calculationResults.surface.buildingArea)],
      ["Espaces extérieurs", formatNumber(calculationResults.surface.outdoorArea)],
      ["Stockage", formatNumber(calculationResults.surface.storageArea)],
      ["TOTAL", formatNumber(calculationResults.surface.totalArea)],
    ],
    theme: "grid",
    headStyles: { fillColor: [0, 0, 0] },
  })

  yPosition = (doc as any).lastAutoTable.finalY + 15

  // Surface breakdown by animal
  doc.setFontSize(12)
  doc.setFont("helvetica", "bold")
  doc.text("Répartition par type d'animal", 20, yPosition)
  yPosition += 8

  const surfaceBreakdownData = Object.entries(calculationResults.surface.breakdown).map(([type, data]) => [
    type.charAt(0).toUpperCase() + type.slice(1),
    formatNumber(data.quantity),
    formatNumber(data.indoorSpace),
    formatNumber(data.outdoorSpace),
  ])

  autoTable(doc, {
    startY: yPosition,
    head: [["Type", "Quantité", "Intérieur (m²)", "Extérieur (m²)"]],
    body: surfaceBreakdownData,
    theme: "grid",
    headStyles: { fillColor: [0, 0, 0] },
  })

  // New page for budget
  doc.addPage()
  yPosition = 20

  doc.setFontSize(14)
  doc.setFont("helvetica", "bold")
  doc.text("BUDGET INITIAL", 20, yPosition)
  yPosition += 10

  autoTable(doc, {
    startY: yPosition,
    head: [["Catégorie", "Montant"]],
    body: [
      ["Infrastructure", formatCurrency(calculationResults.budget.infrastructure)],
      ["Équipement", formatCurrency(calculationResults.budget.equipment)],
      ["Stock initial", formatCurrency(calculationResults.budget.initialStock)],
      ["Fonds de roulement", formatCurrency(calculationResults.budget.workingCapital)],
      ["TOTAL", formatCurrency(calculationResults.budget.totalBudget)],
    ],
    theme: "grid",
    headStyles: { fillColor: [0, 0, 0] },
  })

  yPosition = (doc as any).lastAutoTable.finalY + 15

  doc.setFontSize(12)
  doc.setFont("helvetica", "bold")
  doc.text("Détail des coûts", 20, yPosition)
  yPosition += 8

  const budgetBreakdownData = Object.entries(calculationResults.budget.breakdown).map(([category, amount]) => [
    category.charAt(0).toUpperCase() + category.slice(1),
    formatCurrency(amount),
  ])

  autoTable(doc, {
    startY: yPosition,
    head: [["Poste", "Montant"]],
    body: budgetBreakdownData,
    theme: "grid",
    headStyles: { fillColor: [0, 0, 0] },
  })

  // New page for financial projections
  doc.addPage()
  yPosition = 20

  doc.setFontSize(14)
  doc.setFont("helvetica", "bold")
  doc.text("PROJECTIONS FINANCIÈRES", 20, yPosition)
  yPosition += 10

  // Realistic scenario
  const realisticScenario = calculationResults.scenarios.find((s) => s.type === "realiste")
  if (realisticScenario) {
    doc.setFontSize(12)
    doc.text("Scénario Réaliste", 20, yPosition)
    yPosition += 8

    const projectionData = realisticScenario.projections.map((p) => [
      `Année ${p.year}`,
      formatCurrency(p.revenue),
      formatCurrency(p.operatingCosts),
      formatCurrency(p.netProfit),
      formatCurrency(p.cumulativeProfit),
      `${p.roi.toFixed(1)}%`,
    ])

    autoTable(doc, {
      startY: yPosition,
      head: [["Année", "Revenus", "Coûts", "Profit net", "Profit cumulé", "ROI"]],
      body: projectionData,
      theme: "grid",
      headStyles: { fillColor: [0, 0, 0] },
      styles: { fontSize: 9 },
    })
  }

  // New page for operations
  doc.addPage()
  yPosition = 20

  doc.setFontSize(14)
  doc.setFont("helvetica", "bold")
  doc.text("BESOINS OPÉRATIONNELS", 20, yPosition)
  yPosition += 10

  // Staffing
  doc.setFontSize(12)
  doc.text("Personnel", 20, yPosition)
  yPosition += 8

  autoTable(doc, {
    startY: yPosition,
    head: [["Type", "Nombre"]],
    body: [
      ["Temps plein", calculationResults.staffing.fullTimeWorkers.toString()],
      ["Temps partiel", calculationResults.staffing.partTimeWorkers.toString()],
      ["Coût mensuel", formatCurrency(calculationResults.staffing.estimatedMonthlySalary)],
      ["Coût annuel", formatCurrency(calculationResults.staffing.estimatedAnnualSalary)],
    ],
    theme: "grid",
    headStyles: { fillColor: [0, 0, 0] },
  })

  yPosition = (doc as any).lastAutoTable.finalY + 15

  // Feed requirements
  doc.setFontSize(12)
  doc.setFont("helvetica", "bold")
  doc.text("Alimentation", 20, yPosition)
  yPosition += 8

  const feedData = calculationResults.feed.map((f) => [
    f.animalType.charAt(0).toUpperCase() + f.animalType.slice(1),
    formatNumber(f.monthlyTotal),
    formatNumber(f.annualTotal),
    formatCurrency(f.estimatedMonthlyCost),
    formatCurrency(f.estimatedAnnualCost),
  ])

  autoTable(doc, {
    startY: yPosition,
    head: [["Type", "Mensuel (kg)", "Annuel (kg)", "Coût mensuel", "Coût annuel"]],
    body: feedData,
    theme: "grid",
    headStyles: { fillColor: [0, 0, 0] },
    styles: { fontSize: 9 },
  })

  // Footer on all pages
  const pageCount = doc.getNumberOfPages()
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i)
    doc.setFontSize(8)
    doc.setFont("helvetica", "normal")
    doc.text(`Page ${i} sur ${pageCount} - Généré le ${new Date().toLocaleDateString("fr-FR")}`, 105, 290, {
      align: "center",
    })
  }

  // Save the PDF
  doc.save(`${projectInfo.projectName.replace(/\s+/g, "_")}_Faisabilite.pdf`)
  console.log("[v0] PDF generated successfully")
}
