/** 与 CloudPhotoAPI Result<T> 对齐 */
export type ApiResult<T> = {
  code: number;
  message: string;
  data: T;
};

export type AdminAnalyticsPeriod = {
  from: string;
  to: string;
  timezone: string;
  platform: string;
};

export type AdminOverviewData = {
  period: AdminAnalyticsPeriod;
  users: {
    totalRegistered: number;
    newInPeriod: number;
    newAvgPerDay: number;
  };
  activity: {
    dauAvgInPeriod: number;
    dauLastDayOfRange: number;
    wauRolling7: number;
    mauRolling30: number;
    stickinessPercent: number | null;
    sessionsTotalInPeriod: number;
    sessionsAvgPerDay: number;
  };
  events: {
    totalInPeriod: number;
    pageView: number;
    click: number;
    exposure: number;
  };
  comparison: {
    vsPreviousPeriod: {
      newUsersPercent: number | null;
      dauAvgPercent: number | null;
      mauPercent: number | null;
      eventsTotalPercent: number | null;
    };
  };
};

export type UserActivityDailyRow = {
  date: string;
  newRegistered: number;
  cumulativeRegistered: number;
  dau: number;
  sessions: number;
  avgSessionDurationMin: number | null;
};

export type UserActivityDailyData = {
  period: AdminAnalyticsPeriod;
  rows: UserActivityDailyRow[];
};

export type EventsDailyRow = {
  date: string;
  pageView: number;
  click: number;
  exposure: number;
  total: number;
};

export type EventsDailyData = {
  period: AdminAnalyticsPeriod;
  rows: EventsDailyRow[];
};

export type PageStatRow = {
  pageKey: string;
  pv: number;
};

export type EventsByPageData = {
  period: AdminAnalyticsPeriod;
  rows: PageStatRow[];
};

export type EventStreamItem = {
  id: number;
  userId: string;
  eventType: string;
  page: string | null;
  elementId: string | null;
  platform: string | null;
  appVersion: string | null;
  eventTime: number;
  receivedAt: number;
};

export type EventStreamData = {
  total: number;
  page: number;
  size: number;
  items: EventStreamItem[];
};

export type FunnelMetric = {
  id: string;
  name: string;
  step1Users: number;
  step2Users: number;
  conversionPercent: number | null;
  description: string;
};

export type AdminConversionData = {
  period: AdminAnalyticsPeriod;
  funnelStepWindowMs: number;
  funnels: FunnelMetric[];
};
