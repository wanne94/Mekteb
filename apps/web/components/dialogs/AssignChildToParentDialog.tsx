"use client"

import * as React from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { useAuth } from "@/hooks/useAuth"
import { useParents } from "@/hooks/useParents"
import { useStudents } from "@/hooks/useStudents"

interface AssignChildToParentDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSuccess?: () => void
  // Ako je parentId proslijeđen, dijete se dodaje tom roditelju (parentId je fiksiran)
  parentId?: string
  // Ako je childId proslijeđen, taj učenik se dodaje roditelju (childId je fiksiran)
  childId?: string
}

export function AssignChildToParentDialog({
  open,
  onOpenChange,
  onSuccess,
  parentId: fixedParentId,
  childId: fixedChildId,
}: AssignChildToParentDialogProps) {
  const [selectedParentId, setSelectedParentId] = React.useState<string>("")
  const [selectedChildId, setSelectedChildId] = React.useState<string>("")

  const { organizationId } = useAuth()
  const { parents } = useParents({ organizationId: organizationId || undefined })
  const { students, updateStudent } = useStudents({ organizationId: organizationId || undefined })

  // Reset forme kada se otvori/zatvori dialog
  React.useEffect(() => {
    if (open) {
      setSelectedParentId(fixedParentId || "")
      setSelectedChildId(fixedChildId || "")
    } else {
      setSelectedParentId("")
      setSelectedChildId("")
    }
  }, [open, fixedParentId, fixedChildId])

  const handleAssign = async () => {
    const parentId = fixedParentId || selectedParentId
    const childId = fixedChildId || selectedChildId

    if (!parentId || !childId) {
      alert("Molimo odaberite i roditelja i dijete")
      return
    }

    const parent = parents.find((p) => p.id === parentId)
    const child = students.find((s) => s.id === childId)

    if (!parent || !child) {
      alert("Greška: Roditelj ili dijete ne postoje")
      return
    }

    // Provjeri da li je dijete već dodijeljeno ovom roditelju
    if (child.parentId === parentId) {
      alert(`${child.firstName} ${child.lastName} je već dodijeljen/a roditelju ${parent.firstName} ${parent.lastName}`)
      return
    }

    try {
      // Dodijeli dijete roditelju
      await updateStudent(childId, { parentId })

      alert(`${child.firstName} ${child.lastName} je uspješno dodijeljen/a roditelju ${parent.firstName} ${parent.lastName}`)
      onOpenChange(false)
      onSuccess?.()
    } catch (error) {
      console.error("Error assigning child to parent:", error)
      alert("Greška prilikom dodjeljivanja djeteta roditelju")
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Dodijeli dijete roditelju</DialogTitle>
          <DialogDescription>
            Odaberite roditelja i dijete koje želite da dodijelite
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4 py-4">
          {/* Select Roditelja */}
          <div className="grid gap-2">
            <Label htmlFor="parent">Roditelj</Label>
            {fixedParentId ? (
              <div className="p-2 bg-slate-100 rounded-md">
                <p className="font-medium">
                  {parents.find((p) => p.id === fixedParentId)?.firstName}{" "}
                  {parents.find((p) => p.id === fixedParentId)?.lastName}
                </p>
                <p className="text-sm text-slate-600">
                  {parents.find((p) => p.id === fixedParentId)?.email}
                </p>
              </div>
            ) : (
              <Select value={selectedParentId} onValueChange={setSelectedParentId}>
                <SelectTrigger id="parent">
                  <SelectValue placeholder="Odaberite roditelja" />
                </SelectTrigger>
                <SelectContent>
                  {parents.map((parent) => (
                    <SelectItem key={parent.id} value={parent.id}>
                      {parent.firstName} {parent.lastName} - {parent.email}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          </div>

          {/* Select Djeteta */}
          <div className="grid gap-2">
            <Label htmlFor="child">Dijete</Label>
            {fixedChildId ? (
              <div className="p-2 bg-slate-100 rounded-md">
                <p className="font-medium">
                  {students.find((s) => s.id === fixedChildId)?.firstName}{" "}
                  {students.find((s) => s.id === fixedChildId)?.lastName}
                </p>
                <p className="text-sm text-slate-600">
                  Stepen {students.find((s) => s.id === fixedChildId)?.stepen}
                </p>
              </div>
            ) : (
              <Select value={selectedChildId} onValueChange={setSelectedChildId}>
                <SelectTrigger id="child">
                  <SelectValue placeholder="Odaberite dijete" />
                </SelectTrigger>
                <SelectContent>
                  {students.map((student) => (
                    <SelectItem key={student.id} value={student.id}>
                      {student.firstName} {student.lastName} (Stepen {student.stepen})
                      {student.parentId && " - Ima roditelja"}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Otkaži
          </Button>
          <Button onClick={handleAssign}>Dodijeli</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
