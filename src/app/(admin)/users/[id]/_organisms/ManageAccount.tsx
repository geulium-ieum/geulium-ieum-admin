"use client"

import { Button } from "@/components/ui/Button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { userService } from "@/lib/service/user";
import { AdminUserDetailResponse } from "@/types/api";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function ManageAccount({ user }: { user: AdminUserDetailResponse }) {
  const router = useRouter()
  const [deleteDialogOpen, setDeleteDialogOpen] = useState<boolean>(false)
  const [confirmationId, setConfirmationId] = useState<string>("")
  const [isDeleting, setIsDeleting] = useState<boolean>(false)
  const [deleteFailed, setDeleteFailed] = useState<boolean>(false)
  const canDelete = confirmationId === user.id && !isDeleting

  const handleToggleActivate = async () => {
    try {
      if (user.isActive) {
        await userService.patch.deactivate({ id: user.id })
      } else {
        await userService.patch.activate({ id: user.id })
      }
      router.refresh()
    } catch (error) {
      console.error(error)
    }
  }

  const handleDelete = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!canDelete) return

    setIsDeleting(true)
    setDeleteFailed(false)
    try {
      await userService.delete.user({ id: user.id })
      setDeleteDialogOpen(false)
      router.replace("/users")
    } catch {
      setDeleteFailed(true)
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <div className="rounded-2xl border border-rose-200 bg-surface p-5 dark:border-rose-500/20">
      <h2 className="mb-1 text-sm font-semibold text-foreground">위험 구역</h2>
      <p className="mb-4 text-xs text-muted-foreground">
        계정 상태 변경 및 삭제는 신중하게 진행하세요.
      </p>
      <div className="flex flex-col gap-2">
        <Button
          variant="secondary"
          className="w-full"
          onClick={handleToggleActivate}
        >
          {user.isActive ? "계정 비활성화" : "계정 활성화"}
        </Button>
        <Dialog
          open={deleteDialogOpen}
          disablePointerDismissal
          onOpenChange={(open, eventDetails) => {
            if (isDeleting) {
              eventDetails.cancel()
              return
            }
            if (open) {
              setConfirmationId("")
              setDeleteFailed(false)
            }
            setDeleteDialogOpen(open)
          }}
        >
          <DialogTrigger render={
            <Button
              variant="destructive"
              className="w-full"
            />
          }>
            계정 삭제
          </DialogTrigger>
          <DialogContent showCloseButton={false}>
            <form className="grid gap-4" onSubmit={handleDelete}>
              <DialogHeader>
                <DialogTitle>계정 삭제 확인</DialogTitle>
                <DialogDescription>
                  계정을 삭제하려면 아래 사용자 ID를 입력하세요.
                  <code className="mt-1 block break-all text-foreground">{user.id}</code>
                </DialogDescription>
              </DialogHeader>
              <label className="block space-y-1 text-sm">
                <span>사용자 ID</span>
                <Input
                  value={confirmationId}
                  onChange={(e) => setConfirmationId(e.target.value)}
                  autoComplete="off"
                  disabled={isDeleting}
                />
              </label>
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
                  disabled={!canDelete}
                >
                  {isDeleting ? "삭제 중" : "계정 삭제"}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
