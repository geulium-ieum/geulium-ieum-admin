import { TokenSchema, VerifySchema } from '@/constants/auth';
import { http } from '../utils';
import * as v from 'valibot';
import { getAccessToken } from '../server/auth';

export async function postLogin({
  email,
  password
}: {
  email: string
  password: string
}) {
  try {
    const response = await http.post("auth/login", {
      json: {
        email,
        password
      }
    }).json();
    return v.parse(TokenSchema, response);
  } catch (error) {
    throw error;
  }
};

export async function postRefreshToken({
  refreshToken
}: {
  refreshToken: string
}) {
  try {
    const response = await http.post("auth/refresh", {
      json: { refreshToken }
    }).json();
    return v.parse(TokenSchema, response);
  } catch (error) {
    throw error;
  }
}

export async function postLogout({
  refreshToken
}: {
  refreshToken: string
}) {
  try {
    await http.post("auth/logout", {
      json: { refreshToken }
    });
  } catch (error) {
    throw error;
  }
}

export async function postPasswordResetRequest({
  email
}: {
  email: string
}) {
  try {
    return await http.post("admin/auth/password-reset/request", {
      json: {
        email
      }
    });
  } catch (error) {
    throw error;
  }
}

export async function postPasswordResetVerify({
  email,
  code,
  newPassword
}: {
  email: string
  code: string
  newPassword: string
}) {
  try {
    const token = await getAccessToken();
    const response = await http.post("admin/auth/password-reset/verify", {
      headers: {
        "Authorization": `Bearer ${token}`
      },
      json: {
        email,
        code,
        newPassword
      }
    }).json();
    return v.parse(VerifySchema, response)
  } catch (error) {
    throw error;
  }
}
