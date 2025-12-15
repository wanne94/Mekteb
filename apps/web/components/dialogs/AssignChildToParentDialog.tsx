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
import { useParents } from "@/hooks/useParents"
import { useStudents } from "@/hooks/useStudents"
import { useLanguage } from "@/lib/contexts/LanguageContext"

interface AssignChildToParentDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSuccess?: () => void
  // Ako je parentId proslijeđen, dijete se dodaje tom roditelju (parentId je fiksiran)
  parentId?: string
  // Ako je childId proslijeđen, taj učenik se dodaje roditelju (childId je fiksiran)
  childId?: string
  // Organization ID za dohvatanje podataka
  organizationId?: string
}

export function AssignChildToParentDialog({
  open,
  onOpenChange,
  onSuccess,
  parentId: fixedParentId,
  childId: fixedChildId,
  organizationId,
}: AssignChildToParentDialogProps) {
  const { t } = useLanguage()
  const [selectedParentId, setSelectedParentId] = React.useState<string>("")
  const [selectedChildId, setSelectedChildId] = React.useState<string>("")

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
      alert(t('dialogs.assignChild.errorBothRequired'))
      return
    }

    const parent = parents.find((p) => p.id === parentId)
    const child = students.find((s) => s.id === childId)

    if (!parent || !child) {
      alert(t('dialogs.assignChild.errorNotFound'))
      return
    }

    // Provjeri da li je dijete već dodijeljeno ovom roditelju
    if (child.parentId === parentId) {
      alert(String(t('dialogs.assignChild.alreadyAssigned')).replace('{child}', `${child.firstName} ${child.lastName}`).replace('{parent}', `${parent.firstName} ${parent.lastName}`))
      return
    }

    try {
      // Dodijeli dijete roditelju
      await updateStudent(childId, { parentId })

      alert(t('dialogs.assignChild.success'))
      onOpenChange(false)
      onSuccess?.()
    } catch (error) {
      console.error("Error assigning child to parent:", error)
      alert(t('dialogs.assignChild.errorAssigning'))
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>{t('dialogs.assignChild.title')}</DialogTitle>
          <DialogDescription>
            {t('dialogs.assignChild.description')}
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4 py-4">
          {/* Select Roditelja */}
          <div className="grid gap-2">
            <Label htmlFor="parent">{t('common.parent')}</Label>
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
                  <SelectValue placeholder={t('dialogs.assignChild.selectParent') as string} />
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
            <Label htmlFor="child">{t('common.child')}</Label>
            {fixedChildId ? (
              <div className="p-2 bg-slate-100 rounded-md">
                <p className="font-medium">
                  {students.find((s) => s.id === fixedChildId)?.firstName}{" "}
                  {students.find((s) => s.id === fixedChildId)?.lastName}
                </p>
                <p className="text-sm text-slate-600">
                  {t('common.level')} {students.find((s) => s.id === fixedChildId)?.stepen}
                </p>
              </div>
            ) : (
              <Select value={selectedChildId} onValueChange={setSelectedChildId}>
                <SelectTrigger id="child">
                  <SelectValue placeholder={t('dialogs.assignChild.selectChild') as string} />
                </SelectTrigger>
                <SelectContent>
                  {students.map((student) => (
                    <SelectItem key={student.id} value={student.id}>
                      {student.firstName} {student.lastName} ({t('common.level')} {student.stepen})
                      {student.parentId && ` - ${t('dialogs.assignChild.hasParent')}`}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            {t('common.cancel')}
          </Button>
          <Button onClick={handleAssign}>{t('common.confirm')}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
