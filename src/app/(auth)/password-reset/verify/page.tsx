"use client"

import { Button } from "@/components/ui/Button";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/Field";
import { Input } from "@/components/ui/input";
import { useEffect, useState } from "react";
import { HTTPError } from "ky";
import { authService } from "@/lib/service/auth";
import { useRouter } from "next/navigation";

interface ErrorDetail {
  field: string
  message: string
  rejectedValue: string
}

export default function PasswordResetVerifyPage() {
  const [email, setEmail] = useState<string>("")
  const [code, setCode] = useState<string>("")
  const [newPassword, setNewPassword] = useState<string>("")
  const [codeErrorMessage, setCodeErrorMessage] = useState<string>("")
  const [passwordErrorMessage, setPasswordErrorMessage] = useState<string>("")

  const router = useRouter()

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    try {
      await authService.post.passwordResetVerify({
        email,
        code,
        newPassword
      })
      router.replace("/login")
    } catch (error) {
      console.error(error)
      if (error instanceof HTTPError && error.response.status === 400) {
        const codeError = error.data.details.find((el: ErrorDetail) => el.field === "code")
        const passwordError = error.data.details.find((el: ErrorDetail) => el.field === "newPassword")
        if (codeError) {
          setCodeErrorMessage(codeError.message)
        }
        if (passwordError) {
          setPasswordErrorMessage(passwordError.message)
        }
      }
    }
  }

  useEffect(() => {
    const emailFromLocalStorage = window.localStorage.getItem("email");
    if (emailFromLocalStorage) {
      setEmail(emailFromLocalStorage);
    }
  }, []);
  
  return (
    <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm">
      <div className="mb-6 space-y-1">
        <h1 className="text-lg font-semibold text-foreground">
          비밀번호 재설정 인증
        </h1>
        <p className="text-sm text-muted-foreground">
          이메일로 받은 인증 코드와 새 비밀번호를 입력하세요.
        </p>
      </div>

      <form className="space-y-4" onSubmit={handleSubmit}>
        <Field>
          <FieldLabel htmlFor="email">이메일</FieldLabel>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="admin@geulium-ieum.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </Field>

        <Field>
          <FieldLabel htmlFor="code">인증 코드</FieldLabel>
          <Input
            id="code"
            name="code"
            type="text"
            placeholder="이메일로 받은 코드를 입력하세요"
            value={code}
            onChange={(e) => {
              if (codeErrorMessage) {
                setCodeErrorMessage("")
              }
              setCode(e.target.value)
            }}
          />
          <FieldDescription className={codeErrorMessage ? "text-red-500 font-semibold" : ""}>
            {codeErrorMessage ? codeErrorMessage : "영문·숫자·특수문자를 포함해 8~20자로 입력하세요."}
          </FieldDescription>
        </Field>

        <Field>
          <FieldLabel htmlFor="newPassword">새 비밀번호</FieldLabel>
          <Input
            id="newPassword"
            name="newPassword"
            type="password"
            autoComplete="new-password"
            placeholder="새 비밀번호 입력"
            value={newPassword}
            onChange={(e) => {
              if (passwordErrorMessage) {
                setPasswordErrorMessage("")
              }
              setNewPassword(e.target.value)}
            }
            minLength={8}
            maxLength={20}
          />
          <FieldDescription className={passwordErrorMessage ? "text-red-500 font-semibold" : ""}>
            {passwordErrorMessage ? passwordErrorMessage : "영문·숫자·특수문자를 포함해 8~20자로 입력하세요."}
          </FieldDescription>
        </Field>

        <Button type="submit" className="w-full">
          비밀번호 변경
        </Button>
      </form>
    </div>
  );
}
