"use client"

import { useState } from "react"
import { useFarmStore } from "@/lib/store"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Download, FileText, File, Loader2 } from "lucide-react"
import { generatePDF } from "@/lib/export/pdf-generator"
import { generateDOCX } from "@/lib/export/docx-generator"

export function ExportDialog() {
  const { currentProject, setIsExporting, isExporting } = useFarmStore()
  const [open, setOpen] = useState(false)

  if (!currentProject?.calculationResults) {
    return null
  }

  const handleExportPDF = async () => {
    try {
      setIsExporting(true)
      await generatePDF(currentProject)
      setOpen(false)
    } catch (error) {
      console.error("[v0] PDF export error:", error)
      alert("Erreur lors de l'export PDF")
    } finally {
      setIsExporting(false)
    }
  }

  const handleExportDOCX = async () => {
    try {
      setIsExporting(true)
      await generateDOCX(currentProject)
      setOpen(false)
    } catch (error) {
      console.error("[v0] DOCX export error:", error)
      alert("Erreur lors de l'export DOCX")
    } finally {
      setIsExporting(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Download className="mr-2 h-4 w-4" />
          Exporter
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Exporter le rapport</DialogTitle>
          <DialogDescription>Choisissez le format d'export pour votre étude de faisabilité complète.</DialogDescription>
        </DialogHeader>
        <div className="space-y-3 py-4">
          <Button
            variant="outline"
            className="w-full justify-start bg-transparent"
            onClick={handleExportPDF}
            disabled={isExporting}
          >
            {isExporting ? (
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            ) : (
              <FileText className="mr-2 h-5 w-5 text-red-500" />
            )}
            <div className="text-left">
              <div className="font-semibold">Export PDF</div>
              <div className="text-xs text-muted-foreground">Rapport complet au format PDF</div>
            </div>
          </Button>

          <Button
            variant="outline"
            className="w-full justify-start bg-transparent"
            onClick={handleExportDOCX}
            disabled={isExporting}
          >
            {isExporting ? (
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            ) : (
              <File className="mr-2 h-5 w-5 text-blue-500" />
            )}
            <div className="text-left">
              <div className="font-semibold">Export DOCX</div>
              <div className="text-xs text-muted-foreground">Document Word éditable</div>
            </div>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
