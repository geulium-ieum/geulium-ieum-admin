import * as v from "valibot"

export const TokenSchema = v.object({
  tokenType: v.string(),
  accessToken: v.string(),
  accessTokenExpiresIn: v.number(),
  refreshToken: v.string(),
  refreshTokenExpiresIn: v.number(),
})

export const VerifySchema = v.object({
  message: v.string()
})
