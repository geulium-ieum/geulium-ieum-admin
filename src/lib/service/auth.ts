import { LoginRequest } from "@/types/api";
import { postLogin, postLogout, postPasswordResetRequest, postPasswordResetVerify, postRefreshToken } from "../api/auth";

class AuthService {
  public post = {
    login: async ({ email, password }: LoginRequest) => {
      return await postLogin({ email, password });
    },
    refreshToken: async ({ refreshToken }: { refreshToken: string }) => {
      return await postRefreshToken({ refreshToken });
    },
    logout: async ({ refreshToken }: { refreshToken: string }) => {
      return await postLogout({ refreshToken });
    },
    passwordResetRequest: async ({ email }: { email: string }) => {
      return await postPasswordResetRequest({ email })
    },
    passwordResetVerify: async ({
      email,
      code,
      newPassword
    }: {
      email: string
      code: string
      newPassword: string
    }) => {
      return await postPasswordResetVerify({
        email,
        code,
        newPassword
      })
    }
  }
};

export const authService = new AuthService();
