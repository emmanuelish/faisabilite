"use client"

import { useFarmStore } from "@/lib/store"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { FarmViewer } from "./farm-viewer"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"

export function FarmViewerModal() {
  const { show3DView, setShow3DView, currentProject } = useFarmStore()

  if (!currentProject?.calculationResults) {
    return null
  }

  return (
    <Dialog open={show3DView} onOpenChange={setShow3DView}>
      <DialogContent className="max-w-6xl h-[80vh]">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle>Visualisation 3D de la ferme</DialogTitle>
            <Button variant="ghost" size="icon" onClick={() => setShow3DView(false)}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </DialogHeader>
        <div className="flex-1 rounded-lg border bg-muted/50 overflow-hidden">
          <FarmViewer surface={currentProject.calculationResults.surface} />
        </div>
        <div className="text-sm text-muted-foreground">
          <p>Utilisez la souris pour faire pivoter, zoomer et déplacer la vue.</p>
        </div>
      </DialogContent>
    </Dialog>
  )
}
