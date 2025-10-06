import { Document, Packer, Paragraph, TextRun, Table, TableCell, TableRow, HeadingLevel, AlignmentType } from "docx"
import { saveAs } from "file-saver"
import type { Project } from "../types"

export async function generateDOCX(project: Project): Promise<void> {
  console.log("[v0] Generating DOCX report")

  const { personalInfo, projectInfo, calculationResults } = project

  if (!calculationResults) {
    throw new Error("No calculation results available")
  }

  const formatNumber = (num: number) => new Intl.NumberFormat("fr-FR").format(Math.round(num))
  const formatCurrency = (num: number) =>
    new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" }).format(num)

  const doc = new Document({
    sections: [
      {
        properties: {},
        children: [
          // Title
          new Paragraph({
            text: "ÉTUDE DE FAISABILITÉ",
            heading: HeadingLevel.HEADING_1,
            alignment: AlignmentType.CENTER,
            spacing: { after: 200 },
          }),
          new Paragraph({
            text: projectInfo.projectName,
            heading: HeadingLevel.HEADING_2,
            alignment: AlignmentType.CENTER,
            spacing: { after: 400 },
          }),

          // Project Information
          new Paragraph({
            text: "INFORMATIONS DU PROJET",
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 200, after: 200 },
          }),
          new Paragraph({
            children: [new TextRun({ text: "Porteur du projet: ", bold: true }), new TextRun(personalInfo.name)],
            spacing: { after: 100 },
          }),
          new Paragraph({
            children: [new TextRun({ text: "Email: ", bold: true }), new TextRun(personalInfo.email)],
            spacing: { after: 100 },
          }),
          ...(personalInfo.phone
            ? [
                new Paragraph({
                  children: [new TextRun({ text: "Téléphone: ", bold: true }), new TextRun(personalInfo.phone)],
                  spacing: { after: 100 },
                }),
              ]
            : []),
          new Paragraph({
            children: [new TextRun({ text: "Localisation: ", bold: true }), new TextRun(projectInfo.location)],
            spacing: { after: 100 },
          }),
          new Paragraph({
            children: [
              new TextRun({ text: "Date de démarrage: ", bold: true }),
              new TextRun(new Date(projectInfo.startDate).toLocaleDateString("fr-FR")),
            ],
            spacing: { after: 200 },
          }),

          // Animals
          new Paragraph({
            text: "TYPES D'ANIMAUX",
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 200, after: 200 },
          }),
          ...projectInfo.animals.map(
            (animal) =>
              new Paragraph({
                text: `• ${animal.type}: ${formatNumber(animal.quantity)} têtes`,
                spacing: { after: 100 },
              }),
          ),

          // Overview
          new Paragraph({
            text: "SYNTHÈSE",
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 400, after: 200 },
          }),
          new Paragraph({
            children: [
              new TextRun({ text: "Surface totale recommandée: ", bold: true }),
              new TextRun(`${formatNumber(calculationResults.surface.totalArea)} m²`),
            ],
            spacing: { after: 100 },
          }),
          new Paragraph({
            children: [
              new TextRun({ text: "Budget initial estimé: ", bold: true }),
              new TextRun(formatCurrency(calculationResults.budget.totalBudget)),
            ],
            spacing: { after: 100 },
          }),
          new Paragraph({
            children: [
              new TextRun({ text: "Personnel requis: ", bold: true }),
              new TextRun(`${calculationResults.staffing.fullTimeWorkers} ETP`),
            ],
            spacing: { after: 200 },
          }),

          // Surface Details
          new Paragraph({
            text: "DÉTAIL DES SURFACES",
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 400, after: 200 },
          }),
          new Table({
            rows: [
              new TableRow({
                children: [
                  new TableCell({ children: [new Paragraph({ text: "Catégorie", bold: true })] }),
                  new TableCell({ children: [new Paragraph({ text: "Surface (m²)", bold: true })] }),
                ],
              }),
              new TableRow({
                children: [
                  new TableCell({ children: [new Paragraph("Bâtiments")] }),
                  new TableCell({
                    children: [new Paragraph(formatNumber(calculationResults.surface.buildingArea))],
                  }),
                ],
              }),
              new TableRow({
                children: [
                  new TableCell({ children: [new Paragraph("Espaces extérieurs")] }),
                  new TableCell({
                    children: [new Paragraph(formatNumber(calculationResults.surface.outdoorArea))],
                  }),
                ],
              }),
              new TableRow({
                children: [
                  new TableCell({ children: [new Paragraph("Stockage")] }),
                  new TableCell({
                    children: [new Paragraph(formatNumber(calculationResults.surface.storageArea))],
                  }),
                ],
              }),
              new TableRow({
                children: [
                  new TableCell({ children: [new Paragraph({ text: "TOTAL", bold: true })] }),
                  new TableCell({
                    children: [new Paragraph({ text: formatNumber(calculationResults.surface.totalArea), bold: true })],
                  }),
                ],
              }),
            ],
          }),

          // Budget
          new Paragraph({
            text: "BUDGET INITIAL",
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 400, after: 200 },
          }),
          new Table({
            rows: [
              new TableRow({
                children: [
                  new TableCell({ children: [new Paragraph({ text: "Catégorie", bold: true })] }),
                  new TableCell({ children: [new Paragraph({ text: "Montant", bold: true })] }),
                ],
              }),
              new TableRow({
                children: [
                  new TableCell({ children: [new Paragraph("Infrastructure")] }),
                  new TableCell({
                    children: [new Paragraph(formatCurrency(calculationResults.budget.infrastructure))],
                  }),
                ],
              }),
              new TableRow({
                children: [
                  new TableCell({ children: [new Paragraph("Équipement")] }),
                  new TableCell({
                    children: [new Paragraph(formatCurrency(calculationResults.budget.equipment))],
                  }),
                ],
              }),
              new TableRow({
                children: [
                  new TableCell({ children: [new Paragraph("Stock initial")] }),
                  new TableCell({
                    children: [new Paragraph(formatCurrency(calculationResults.budget.initialStock))],
                  }),
                ],
              }),
              new TableRow({
                children: [
                  new TableCell({ children: [new Paragraph("Fonds de roulement")] }),
                  new TableCell({
                    children: [new Paragraph(formatCurrency(calculationResults.budget.workingCapital))],
                  }),
                ],
              }),
              new TableRow({
                children: [
                  new TableCell({ children: [new Paragraph({ text: "TOTAL", bold: true })] }),
                  new TableCell({
                    children: [
                      new Paragraph({ text: formatCurrency(calculationResults.budget.totalBudget), bold: true }),
                    ],
                  }),
                ],
              }),
            ],
          }),

          // Financial Projections
          new Paragraph({
            text: "PROJECTIONS FINANCIÈRES - Scénario Réaliste",
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 400, after: 200 },
          }),
        ],
      },
    ],
  })

  const blob = await Packer.toBlob(doc)
  saveAs(blob, `${projectInfo.projectName.replace(/\s+/g, "_")}_Faisabilite.docx`)
  console.log("[v0] DOCX generated successfully")
}
