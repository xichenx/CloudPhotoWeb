const KEY = 'cloudphoto_admin_jwt';
const REFRESH_KEY = 'cloudphoto_admin_refresh_jwt';
const USER_KEY = 'cloudphoto_admin_user';

export type AdminUserBrief = {
  id: string;
  username: string;
  email: string;
  role: string;
};

export function getAdminToken(): string | null {
  const t = localStorage.getItem(KEY);
  return t && t.trim() ? t.trim() : null;
}

export function setAdminToken(token: string): void {
  const v = token.trim();
  if (v) {
    localStorage.setItem(KEY, v);
  } else {
    localStorage.removeItem(KEY);
  }
}

export function getAdminRefreshToken(): string | null {
  const t = localStorage.getItem(REFRESH_KEY);
  return t && t.trim() ? t.trim() : null;
}

export function getAdminUser(): AdminUserBrief | null {
  const raw = localStorage.getItem(USER_KEY);
  if (!raw) {
    return null;
  }
  try {
    const o = JSON.parse(raw) as AdminUserBrief;
    if (o && typeof o.id === 'string' && typeof o.email === 'string') {
      return o;
    }
  } catch {
    /* ignore */
  }
  return null;
}

export function setAdminUser(user: AdminUserBrief | null): void {
  if (user) {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(USER_KEY);
  }
}

/**
 * 写入登录会话（Access / Refresh 与展示用用户信息）
 */
export function setAdminSession(access: string, refresh: string, user: AdminUserBrief): void {
  setAdminToken(access);
  const r = refresh.trim();
  if (r) {
    localStorage.setItem(REFRESH_KEY, r);
  } else {
    localStorage.removeItem(REFRESH_KEY);
  }
  setAdminUser(user);
}

/**
 * 登出：清除 Token 与本地用户信息
 */
export function clearAdminSession(): void {
  localStorage.removeItem(KEY);
  localStorage.removeItem(REFRESH_KEY);
  localStorage.removeItem(USER_KEY);
}
