import type {
  AdminConversionData,
  AdminOverviewData,
  ApiResult,
  EventStreamData,
  EventsByPageData,
  EventsDailyData,
  UserActivityDailyData,
} from './adminAnalyticsTypes';

const DEFAULT_TZ = 'Asia/Shanghai';

function buildQuery(params: Record<string, string | number | undefined>): string {
  const u = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== '') {
      u.set(k, String(v));
    }
  });
  const s = u.toString();
  return s ? `?${s}` : '';
}

async function adminGet<T>(path: string, token: string, params: Record<string, string | number | undefined>): Promise<T> {
  const url = `${path}${buildQuery(params)}`;
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/json',
    },
  });
  const json = (await res.json()) as ApiResult<T>;
  if (json.code !== 200) {
    throw new Error(json.message || `请求失败 (${json.code})`);
  }
  return json.data;
}

export type DateRangeKey = 'today' | 'week' | 'month';

export function rangeToFromTo(key: DateRangeKey): { from: string; to: string } {
  const to = new Date();
  const toStr = formatYmd(to);
  if (key === 'today') {
    return { from: toStr, to: toStr };
  }
  const from = new Date(to);
  if (key === 'week') {
    from.setDate(from.getDate() - 6);
  } else {
    from.setDate(from.getDate() - 29);
  }
  return { from: formatYmd(from), to: toStr };
}

export function formatYmd(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function shortDateLabel(ymd: string): string {
  const p = ymd.split('-');
  if (p.length === 3) {
    return `${p[1]}-${p[2]}`;
  }
  return ymd;
}

export function fetchOverview(
  token: string,
  from: string,
  to: string,
  platform: string = 'ALL'
): Promise<AdminOverviewData> {
  return adminGet<AdminOverviewData>('/api/admin/analytics/overview', token, {
    from,
    to,
    timezone: DEFAULT_TZ,
    platform,
  });
}

export function fetchUsersActivityDaily(
  token: string,
  from: string,
  to: string,
  platform: string = 'ALL'
): Promise<UserActivityDailyData> {
  return adminGet<UserActivityDailyData>('/api/admin/analytics/users-activity/daily', token, {
    from,
    to,
    timezone: DEFAULT_TZ,
    platform,
  });
}

export function fetchEventsDaily(
  token: string,
  from: string,
  to: string,
  platform: string = 'ALL'
): Promise<EventsDailyData> {
  return adminGet<EventsDailyData>('/api/admin/analytics/events/daily', token, {
    from,
    to,
    timezone: DEFAULT_TZ,
    platform,
  });
}

export function fetchEventsByPage(
  token: string,
  from: string,
  to: string,
  limit: number = 20,
  platform: string = 'ALL'
): Promise<EventsByPageData> {
  return adminGet<EventsByPageData>('/api/admin/analytics/events/by-page', token, {
    from,
    to,
    timezone: DEFAULT_TZ,
    platform,
    limit,
  });
}

export function fetchConversion(
  token: string,
  from: string,
  to: string,
  platform: string = 'ALL'
): Promise<AdminConversionData> {
  return adminGet<AdminConversionData>('/api/admin/analytics/conversion', token, {
    from,
    to,
    timezone: DEFAULT_TZ,
    platform,
  });
}

export function fetchEventStream(
  token: string,
  from: string,
  to: string,
  page: number = 1,
  size: number = 20,
  eventType?: string,
  platform: string = 'ALL'
): Promise<EventStreamData> {
  return adminGet<EventStreamData>('/api/admin/analytics/events/stream', token, {
    from,
    to,
    timezone: DEFAULT_TZ,
    platform,
    page,
    size,
    eventType,
  });
}
