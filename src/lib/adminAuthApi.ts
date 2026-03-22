import type { ApiResult } from './adminAnalyticsTypes';

export type AdminLoginResponse = {
  accessToken: string;
  accessExpires: number;
  refreshToken: string;
  refreshExpires: number;
  user: AdminUserDto;
};

export type AdminUserDto = {
  id: string;
  username: string;
  email: string;
  phone?: string | null;
  avatarUrl?: string | null;
  role: string;
  createdAt?: number | null;
  lastLogin?: number | null;
};

async function postJson<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(path, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(body),
  });
  const json = (await res.json()) as ApiResult<T>;
  if (json.code !== 200) {
    throw new Error(json.message || `请求失败 (${json.code})`);
  }
  return json.data;
}

/**
 * 管理后台登录（邮箱 + 密码）
 */
export function adminAuthLogin(account: string, password: string): Promise<AdminLoginResponse> {
  return postJson<AdminLoginResponse>('/api/admin/auth/login', { account, password });
}

export type AdminRegisterBody = {
  username: string;
  email: string;
  password: string;
  registerSecret: string;
};

/**
 * 管理后台注册（需与服务端 APP_ADMIN_REGISTER_SECRET 一致）
 */
export function adminAuthRegister(body: AdminRegisterBody): Promise<AdminUserDto> {
  return postJson<AdminUserDto>('/api/admin/auth/register', body);
}
