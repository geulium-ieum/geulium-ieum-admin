"use client"

import { Button } from "@/components/ui/Button"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { tributeService } from "@/lib/service/tribute"
import { TributeResponse } from "@/types/api"
import { useRouter } from "next/navigation"
import { useState } from "react"

export default function Delete({ tribute }: { tribute: TributeResponse }) {
  const [deleteDialogOpen, setDeleteDialogOpen] = useState<boolean>(false)
  const [isDeleting, setIsDeleting] = useState<boolean>(false)
  const [deleteFailed, setDeleteFailed] = useState<boolean>(false)

  const router = useRouter()

  const handleDelete = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()

    setIsDeleting(true)
    try {
      await tributeService.delete.tribute({ id: tribute.id })
      setDeleteDialogOpen(false)
      router.refresh()
    } catch {
      setDeleteFailed(true)
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <Dialog
      open={deleteDialogOpen}
      disablePointerDismissal
      onOpenChange={(open, eventDetails) => {
        if (isDeleting) {
          eventDetails.cancel()
          return
        }
        if (open) {
          setDeleteFailed(false)
        }
        setDeleteDialogOpen(open)
      }}
    >
      <DialogTrigger render={
        <Button
          size="sm"
          variant="destructive"
        />
      }>
        삭제
      </DialogTrigger>
      <DialogContent showCloseButton={false}>
        <form className="grid gap-4" onSubmit={handleDelete}>
          <DialogHeader>
            <DialogTitle>추모글 삭제 확인</DialogTitle>
            <DialogDescription>
              컨텐츠를 삭제하시겠습니까?
            </DialogDescription>
          </DialogHeader>
          {deleteFailed && (
            <p role="alert" className="text-sm text-destructive">
              계정을 삭제하지 못했습니다. 다시 시도해 주세요.
            </p>
          )}
          <DialogFooter>
            <DialogClose render={
              <Button
                type="button"
                variant="secondary"
                disabled={isDeleting}
              />
            }>
              취소
            </DialogClose>
            <Button
              type="submit"
              variant="destructive"
              disabled={isDeleting}
            >
              {isDeleting ? "삭제 중" : "계정 삭제"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
