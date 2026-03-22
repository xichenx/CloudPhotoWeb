import { useEffect, useMemo, useState } from 'react';
import {
  Line,
  LineChart,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  ComposedChart,
  Area,
} from 'recharts';
import { MousePointerClick, Layout, Users, Activity, UserRound, UserPlus, Flame, Percent } from 'lucide-react';
import { AdminKpiCard } from '../../components/admin/AdminKpiCard';
import { AdminPageHeader } from '../../components/admin/AdminPageHeader';
import { AdminDataTable } from '../../components/admin/AdminDataTable';
import { useAdminAnalyticsContext } from '../../context/AdminAnalyticsContext';
import { getAdminToken } from '../../lib/adminToken';
import {
  fetchConversion,
  fetchEventsByPage,
  fetchEventsDaily,
  fetchOverview,
  fetchUsersActivityDaily,
  rangeToFromTo,
  shortDateLabel,
  type DateRangeKey,
} from '../../lib/adminAnalyticsClient';
import type { AdminOverviewData, UserActivityDailyRow } from '../../lib/adminAnalyticsTypes';

type PlatformSessionRow = {
  platform: string;
  sessions: string;
  share: string;
  trend: string;
  tone: 'neutral' | 'positive' | 'negative';
};

/* ---------- 无 Token 时的演示数据 ---------- */
const DEMO_TREND = [
  { name: '周一', pv: 320, dau: 180, events: 2100 },
  { name: '周二', pv: 410, dau: 220, events: 2680 },
  { name: '周三', pv: 380, dau: 195, events: 2410 },
  { name: '周四', pv: 520, dau: 280, events: 3120 },
  { name: '周五', pv: 480, dau: 260, events: 2890 },
  { name: '周六', pv: 390, dau: 210, events: 2340 },
  { name: '周日', pv: 350, dau: 190, events: 2180 },
];
const DEMO_PIE = [
  { name: '曝光', value: 4200, color: '#0284c7' },
  { name: '点击', value: 1800, color: '#38bdf8' },
  { name: '页面浏览', value: 950, color: '#7dd3fc' },
];
const DEMO_PLATFORM: PlatformSessionRow[] = [
  { platform: 'iOS', sessions: '6,820', share: '52.4%', trend: '—', tone: 'neutral' },
  { platform: 'Android', sessions: '6,204', share: '47.6%', trend: '—', tone: 'neutral' },
];
const DEMO_TOP_PAGES = [
  { page: 'home', views: 4280, bounce: '—' },
  { page: 'album_list', views: 3120, bounce: '—' },
];
const DEMO_USER_DAY = [
  { name: '周一', newReg: 38, cumUsers: 12320, dau: 892, sessions: 2850, avgSessionMin: 3.9 },
  { name: '周二', newReg: 52, cumUsers: 12372, dau: 948, sessions: 3020, avgSessionMin: 4.1 },
  { name: '周三', newReg: 41, cumUsers: 12413, dau: 901, sessions: 2910, avgSessionMin: 4.0 },
  { name: '周四', newReg: 48, cumUsers: 12461, dau: 1024, sessions: 3180, avgSessionMin: 4.3 },
  { name: '周五', newReg: 44, cumUsers: 12505, dau: 978, sessions: 3060, avgSessionMin: 4.2 },
  { name: '周六', newReg: 35, cumUsers: 12540, dau: 864, sessions: 2680, avgSessionMin: 3.8 },
  { name: '周日', newReg: 31, cumUsers: 12571, dau: 831, sessions: 2550, avgSessionMin: 3.7 },
];

function fmtDeltaPct(n: number | null | undefined): { text: string; tone: 'positive' | 'negative' | 'neutral' } {
  if (n == null || Number.isNaN(n)) {
    return { text: '—', tone: 'neutral' };
  }
  const sign = n >= 0 ? '+' : '';
  return {
    text: `${sign}${n}%`,
    tone: n > 0 ? 'positive' : n < 0 ? 'negative' : 'neutral',
  };
}

function mergeTrendRows(
  users: UserActivityDailyRow[],
  events: { date: string; pageView: number; total: number }[]
): { name: string; pv: number; dau: number; events: number }[] {
  const em = new Map(events.map((e) => [e.date, e]));
  return users.map((u) => {
    const ev = em.get(u.date);
    return {
      name: shortDateLabel(u.date),
      pv: ev?.pageView ?? 0,
      dau: u.dau,
      events: ev?.total ?? 0,
    };
  });
}

export default function AdminOverview() {
  const { tokenVersion } = useAdminAnalyticsContext();
  const [rangeKey, setRangeKey] = useState<DateRangeKey>('week');
  const [platform, setPlatform] = useState<'ALL' | 'Android' | 'iOS'>('ALL');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [overview, setOverview] = useState<AdminOverviewData | null>(null);
  const [userDaily, setUserDaily] = useState<UserActivityDailyRow[]>([]);
  const [eventsDaily, setEventsDaily] = useState<{ date: string; pageView: number; total: number }[]>([]);
  const [topPages, setTopPages] = useState<{ page: string; views: number; bounce: string }[]>([]);
  const [loginConversionPct, setLoginConversionPct] = useState<number | null>(null);
  const [platIosSessions, setPlatIosSessions] = useState<number | null>(null);
  const [platAndSessions, setPlatAndSessions] = useState<number | null>(null);

  const { from, to } = useMemo(() => rangeToFromTo(rangeKey), [rangeKey]);
  const token = getAdminToken();
  const live = Boolean(token);

  useEffect(() => {
    if (!token) {
      setOverview(null);
      setUserDaily([]);
      setEventsDaily([]);
      setTopPages([]);
      setLoginConversionPct(null);
      setPlatIosSessions(null);
      setPlatAndSessions(null);
      setError(null);
      return;
    }
    let cancelled = false;
    (async () => {
      setLoading(true);
      setError(null);
      try {
        const [ov, ud, ed, bp, conv, ovIos, ovAnd] = await Promise.all([
          fetchOverview(token, from, to, platform),
          fetchUsersActivityDaily(token, from, to, platform),
          fetchEventsDaily(token, from, to, platform),
          fetchEventsByPage(token, from, to, 10, platform),
          fetchConversion(token, from, to, platform),
          platform === 'ALL'
            ? fetchOverview(token, from, to, 'iOS')
            : Promise.resolve(null),
          platform === 'ALL'
            ? fetchOverview(token, from, to, 'Android')
            : Promise.resolve(null),
        ]);
        if (cancelled) {
          return;
        }
        setOverview(ov);
        setUserDaily(ud.rows);
        setEventsDaily(ed.rows.map((r) => ({ date: r.date, pageView: r.pageView, total: r.total })));
        setTopPages(bp.rows.map((r) => ({ page: r.pageKey, views: Number(r.pv), bounce: '—' })));
        const loginFunnel = conv.funnels.find((f) => f.id === 'login_click_to_photo_timeline');
        setLoginConversionPct(loginFunnel?.conversionPercent ?? null);
        if (ovIos && ovAnd) {
          setPlatIosSessions(ovIos.activity.sessionsTotalInPeriod);
          setPlatAndSessions(ovAnd.activity.sessionsTotalInPeriod);
        } else {
          setPlatIosSessions(null);
          setPlatAndSessions(null);
        }
      } catch (e) {
        if (!cancelled) {
          setError(e instanceof Error ? e.message : '加载失败');
          setOverview(null);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [token, tokenVersion, from, to, platform]);

  const userChartRows = useMemo(() => {
    if (!live || userDaily.length === 0) {
      return DEMO_USER_DAY;
    }
    return userDaily.map((r) => ({
      name: shortDateLabel(r.date),
      newReg: r.newRegistered,
      cumUsers: r.cumulativeRegistered,
      dau: r.dau,
      sessions: r.sessions,
      avgSessionMin: r.avgSessionDurationMin ?? 0,
    }));
  }, [live, userDaily]);

  const trendData = useMemo(() => {
    if (!live || userDaily.length === 0) {
      return DEMO_TREND;
    }
    return mergeTrendRows(userDaily, eventsDaily);
  }, [live, userDaily, eventsDaily]);

  const pieData = useMemo(() => {
    if (!live || !overview) {
      return DEMO_PIE;
    }
    const { exposure, click, pageView } = overview.events;
    return [
      { name: '曝光', value: exposure, color: '#0284c7' },
      { name: '点击', value: click, color: '#38bdf8' },
      { name: '页面浏览', value: pageView, color: '#7dd3fc' },
    ];
  }, [live, overview]);

  const totalEvents = pieData.reduce((s, p) => s + p.value, 0);
  const lastUserRow = userChartRows[userChartRows.length - 1];
  const sumNewReg = userChartRows.reduce((s, d) => s + d.newReg, 0);
  const avgDau = userChartRows.length
    ? Math.round(userChartRows.reduce((s, d) => s + d.dau, 0) / userChartRows.length)
    : 0;

  const platformRows = useMemo((): PlatformSessionRow[] => {
    if (!live || platIosSessions == null || platAndSessions == null) {
      return DEMO_PLATFORM;
    }
    const t = platIosSessions + platAndSessions;
    if (t <= 0) {
      return [
        { platform: 'iOS', sessions: '0', share: '—', trend: '—', tone: 'neutral' },
        { platform: 'Android', sessions: '0', share: '—', trend: '—', tone: 'neutral' },
      ];
    }
    return [
      {
        platform: 'iOS',
        sessions: platIosSessions.toLocaleString(),
        share: `${((100 * platIosSessions) / t).toFixed(1)}%`,
        trend: '—',
        tone: 'neutral',
      },
      {
        platform: 'Android',
        sessions: platAndSessions.toLocaleString(),
        share: `${((100 * platAndSessions) / t).toFixed(1)}%`,
        trend: '—',
        tone: 'neutral',
      },
    ];
  }, [live, platIosSessions, platAndSessions]);

  const topPagesRows = live && topPages.length > 0 ? topPages : DEMO_TOP_PAGES;

  const rangeLabel = rangeKey === 'today' ? '今日' : rangeKey === 'week' ? '近 7 日' : '近 30 日';

  const ovCmp = overview?.comparison.vsPreviousPeriod;
  const pvDelta = fmtDeltaPct(ovCmp?.eventsTotalPercent);
  const newDelta = fmtDeltaPct(ovCmp?.newUsersPercent);
  const dauDelta = fmtDeltaPct(ovCmp?.dauAvgPercent);
  const mauDelta = fmtDeltaPct(ovCmp?.mauPercent);

  const kpiPv = live && overview
    ? Math.round(overview.events.pageView / Math.max(1, userChartRows.length))
    : 3280;
  const kpiDau = live && overview ? overview.activity.dauAvgInPeriod : avgDau;
  const kpiEvents = live && overview ? overview.events.totalInPeriod : totalEvents;
  const kpiConv = live && loginConversionPct != null ? `${loginConversionPct}%` : '12.4%';
  const convDelta = live ? { text: '登录→首页', tone: 'neutral' as const } : { text: '-0.6pt', tone: 'negative' as const };

  return (
    <div className="animate-fade-in">
      <AdminPageHeader
        title="数据概览"
        description="用户规模与活跃度、访问与事件趋势。配置管理员 JWT 后自动拉取 /api/admin/analytics/*。"
        breadcrumbs={[{ label: '数据概览' }]}
        meta={
          <div className="flex flex-wrap items-center gap-3">
            <label className="text-xs text-slate-500">周期</label>
            <select
              value={rangeKey}
              onChange={(e) => setRangeKey(e.target.value as DateRangeKey)}
              className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs text-slate-800 shadow-sm"
            >
              <option value="today">今日</option>
              <option value="week">近 7 日</option>
              <option value="month">近 30 日</option>
            </select>
            <label className="text-xs text-slate-500">平台</label>
            <select
              value={platform}
              onChange={(e) => setPlatform(e.target.value as typeof platform)}
              className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs text-slate-800 shadow-sm"
            >
              <option value="ALL">全部</option>
              <option value="Android">Android</option>
              <option value="iOS">iOS</option>
            </select>
            <p className="text-xs text-slate-500">
              当前：<span className="font-medium text-slate-700">{rangeLabel}</span>
              {live ? ' · 实时 API' : ' · 演示数据（侧栏填写 Token）'}
            </p>
          </div>
        }
      />

      {error && (
        <div className="mb-4 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
          {error}
        </div>
      )}
      {loading && (
        <p className="mb-4 text-sm text-slate-500">正在加载统计数据…</p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        <AdminKpiCard
          label="页面浏览 PV（日均）"
          value={Number(kpiPv).toLocaleString()}
          subLabel={live ? '周期内 PAGE_VIEW / 天数' : '日均（近 7 日演示）'}
          deltaValue={live ? pvDelta.text : '+8.2%'}
          deltaLabel={live ? '事件量环比' : '较上周期'}
          deltaTone={live ? pvDelta.tone : 'positive'}
          icon={Layout}
          iconClassName="bg-sky-600"
        />
        <AdminKpiCard
          label="DAU（日均）"
          value={typeof kpiDau === 'number' ? kpiDau.toLocaleString() : String(kpiDau)}
          subLabel={live ? '埋点去重用户' : '独立访客（演示）'}
          deltaValue={live ? dauDelta.text : '+5.4%'}
          deltaLabel={live ? 'DAU 日均环比' : '较上周期'}
          deltaTone={live ? dauDelta.tone : 'positive'}
          icon={Users}
          iconClassName="bg-indigo-600"
        />
        <AdminKpiCard
          label="埋点事件量"
          value={kpiEvents.toLocaleString()}
          subLabel="曝光 / 点击 / 浏览合计"
          deltaValue={live ? pvDelta.text : '+6.0%'}
          deltaLabel={live ? '较上周期' : '较上周期'}
          deltaTone={live ? pvDelta.tone : 'positive'}
          icon={Activity}
          iconClassName="bg-amber-500"
        />
        <AdminKpiCard
          label="登录→照片首页转化率"
          value={kpiConv}
          subLabel={live ? '24h 内（见转化接口）' : '列表 → 详情点击率（演示）'}
          deltaValue={live ? convDelta.text : convDelta.text}
          deltaLabel={live ? '漏斗口径' : '较上周期'}
          deltaTone={convDelta.tone}
          icon={MousePointerClick}
          iconClassName="bg-emerald-600"
        />
      </div>

      <h2 className="text-base font-semibold text-slate-900 mb-1">用户与 App 活跃度</h2>
      <p className="text-xs text-slate-500 mb-4">
        注册存量、拉新、日活与粘性；DAU/MAU 来自 app_event 去重用户
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        <AdminKpiCard
          label="累计注册用户"
          value={(live && overview ? overview.users.totalRegistered : lastUserRow.cumUsers).toLocaleString()}
          subLabel={live ? `截至 ${overview?.period.to}` : '截至周期末（演示）'}
          deltaValue={live ? newDelta.text : '+2.1%'}
          deltaLabel={live ? '新增环比' : '较上周期末'}
          deltaTone={live ? newDelta.tone : 'positive'}
          icon={UserRound}
          iconClassName="bg-violet-600"
        />
        <AdminKpiCard
          label="周期内新增注册"
          value={(live && overview ? overview.users.newInPeriod : sumNewReg).toLocaleString()}
          subLabel={
            live && overview
              ? `日均约 ${overview.users.newAvgPerDay}`
              : `日均约 ${Math.round(sumNewReg / 7)} 人`
          }
          deltaValue={live ? newDelta.text : '+5.8%'}
          deltaLabel={live ? '较上周期' : '较上 7 日'}
          deltaTone={live ? newDelta.tone : 'positive'}
          icon={UserPlus}
          iconClassName="bg-teal-600"
        />
        <AdminKpiCard
          label="DAU（周期末日）"
          value={(live && overview ? overview.activity.dauLastDayOfRange : lastUserRow.dau).toLocaleString()}
          subLabel={
            live && overview
              ? `日均 ${overview.activity.dauAvgInPeriod}`
              : `日均 ${avgDau}`
          }
          deltaValue={live ? dauDelta.text : '+3.2%'}
          deltaLabel={live ? 'DAU 日均环比' : '较上周期'}
          deltaTone={live ? dauDelta.tone : 'positive'}
          icon={Flame}
          iconClassName="bg-orange-500"
        />
        <AdminKpiCard
          label="MAU & 粘性"
          value={(live && overview ? overview.activity.mauRolling30 : 8420).toLocaleString()}
          subLabel={
            live && overview
              ? `近 7 日 WAU ${overview.activity.wauRolling7} · 粘性 ${overview.activity.stickinessPercent ?? '—'}%`
              : `近 30 日 MAU · DAU/MAU 演示`
          }
          deltaValue={live ? mauDelta.text : '+1.4%'}
          deltaLabel={live ? 'MAU 环比' : 'MAU 环比'}
          deltaTone={live ? mauDelta.tone : 'positive'}
          icon={Percent}
          iconClassName="bg-slate-700"
        />
      </div>

      <div className="grid xl:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-lg border border-slate-200/80 shadow-sm p-5 sm:p-6">
          <h3 className="text-base font-semibold text-slate-900 mb-1">用户规模与拉新</h3>
          <p className="text-xs text-slate-500 mb-5">累计注册（左轴）与每日新增（柱）</p>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={userChartRows} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} stroke="#94a3b8" tickLine={false} axisLine={false} />
                <YAxis
                  yAxisId="left"
                  tick={{ fontSize: 11 }}
                  stroke="#94a3b8"
                  tickLine={false}
                  axisLine={false}
                  domain={['dataMin - 50', 'dataMax + 30']}
                />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  tick={{ fontSize: 11 }}
                  stroke="#94a3b8"
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '12px' }} />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Area
                  yAxisId="left"
                  type="monotone"
                  dataKey="cumUsers"
                  name="累计注册"
                  fill="#c4b5fd"
                  stroke="#7c3aed"
                  fillOpacity={0.25}
                  strokeWidth={2}
                />
                <Bar yAxisId="right" dataKey="newReg" name="新增注册" fill="#14b8a6" radius={[4, 4, 0, 0]} maxBarSize={36} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="bg-white rounded-lg border border-slate-200/80 shadow-sm p-5 sm:p-6">
          <h3 className="text-base font-semibold text-slate-900 mb-1">活跃度：DAU 与会话</h3>
          <p className="text-xs text-slate-500 mb-5">会话为去重 user_id + session_id（有 session 时）</p>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={userChartRows} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} stroke="#94a3b8" tickLine={false} axisLine={false} />
                <YAxis yAxisId="l" tick={{ fontSize: 11 }} stroke="#94a3b8" tickLine={false} axisLine={false} />
                <YAxis
                  yAxisId="r"
                  orientation="right"
                  tick={{ fontSize: 11 }}
                  stroke="#94a3b8"
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '12px' }} />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Line
                  yAxisId="l"
                  type="monotone"
                  dataKey="dau"
                  name="DAU"
                  stroke="#ea580c"
                  strokeWidth={2}
                  dot={{ r: 3, fill: '#ea580c', strokeWidth: 0 }}
                />
                <Line
                  yAxisId="r"
                  type="monotone"
                  dataKey="sessions"
                  name="会话数"
                  stroke="#0284c7"
                  strokeWidth={2}
                  dot={false}
                  strokeDasharray="5 5"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="mb-8">
        <h3 className="text-base font-semibold text-slate-900 mb-1">用户与活跃分日明细</h3>
        <p className="text-xs text-slate-500 mb-3">便于导出后对齐运营活动</p>
        <AdminDataTable
          caption="用户与活跃度按日"
          dense
          rowKey={(r) => r.name}
          columns={[
            { key: 'day', header: '日期', render: (r) => <span className="font-medium text-slate-800">{r.name}</span> },
            {
              key: 'new',
              header: '新增注册',
              className: 'text-right tabular-nums',
              render: (r) => r.newReg.toLocaleString(),
            },
            {
              key: 'cum',
              header: '累计注册',
              className: 'text-right tabular-nums',
              render: (r) => r.cumUsers.toLocaleString(),
            },
            { key: 'dau', header: 'DAU', className: 'text-right tabular-nums', render: (r) => r.dau.toLocaleString() },
            {
              key: 'sess',
              header: '会话数',
              className: 'text-right tabular-nums',
              render: (r) => r.sessions.toLocaleString(),
            },
            {
              key: 'avg',
              header: '人均时长(分)',
              className: 'text-right tabular-nums text-slate-600',
              render: (r) => (r.avgSessionMin ? r.avgSessionMin.toFixed(1) : '—'),
            },
          ]}
          rows={userChartRows}
        />
      </div>

      <div className="grid xl:grid-cols-3 gap-6 mb-8">
        <div className="xl:col-span-2 bg-white rounded-lg border border-slate-200/80 shadow-sm p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-5">
            <div>
              <h2 className="text-base font-semibold text-slate-900">访问与事件趋势</h2>
              <p className="text-xs text-slate-500 mt-0.5">PV、DAU 与事件总量（同周期对齐）</p>
            </div>
          </div>
          <div className="h-[300px] w-full min-h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} stroke="#94a3b8" tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 11 }} stroke="#94a3b8" tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    borderRadius: '8px',
                    border: '1px solid #e2e8f0',
                    fontSize: '12px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Line type="monotone" dataKey="pv" name="PV" stroke="#0284c7" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="dau" name="DAU" stroke="#6366f1" strokeWidth={2} dot={false} />
                <Line
                  type="monotone"
                  dataKey="events"
                  name="事件量"
                  stroke="#d97706"
                  strokeWidth={2}
                  dot={false}
                  strokeDasharray="4 4"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-slate-200/80 shadow-sm p-5 sm:p-6 flex flex-col">
          <div className="mb-4">
            <h2 className="text-base font-semibold text-slate-900">事件类型结构</h2>
            <p className="text-xs text-slate-500 mt-0.5">当前周期内各类型条数</p>
          </div>
          <div className="flex-1 min-h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={52}
                  outerRadius={78}
                  paddingAngle={2}
                  dataKey="value"
                  nameKey="name"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} stroke="transparent" />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value: number) => [value.toLocaleString(), '次数']}
                  contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '12px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <ul className="mt-2 space-y-2 border-t border-slate-100 pt-4">
            {pieData.map((p) => (
              <li key={p.name} className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 text-slate-600">
                  <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: p.color }} />
                  {p.name}
                </span>
                <span className="tabular-nums font-medium text-slate-800">
                  {p.value.toLocaleString()}
                  <span className="text-slate-400 font-normal ml-1">
                    ({totalEvents > 0 ? ((p.value / totalEvents) * 100).toFixed(1) : '0'}%)
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div>
          <h2 className="text-base font-semibold text-slate-900 mb-3">平台与会话结构</h2>
          <p className="text-xs text-slate-500 mb-2">
            {live && platform === 'ALL'
              ? '按各平台筛选后的会话总量占比（全平台视图下）'
              : '筛选为单一平台时下方为演示结构'}
          </p>
          <AdminDataTable
            caption="按平台的会话量"
            dense
            rowKey={(r) => r.platform}
            columns={[
              { key: 'p', header: '平台', render: (r) => <span className="font-medium text-slate-800">{r.platform}</span> },
              {
                key: 's',
                header: '会话量',
                className: 'text-right',
                render: (r) => r.sessions,
              },
              { key: 'sh', header: '占比', className: 'text-right', render: (r) => r.share },
              {
                key: 't',
                header: '环比',
                className: 'text-right',
                render: (r) => (
                  <span className={r.tone === 'positive' ? 'text-emerald-600 font-medium' : 'text-slate-600'}>
                    {r.trend}
                  </span>
                ),
              },
            ]}
            rows={platformRows}
          />
        </div>

        <div>
          <div className="flex items-center justify-between gap-2 mb-3">
            <h2 className="text-base font-semibold text-slate-900">页面访问 TOP</h2>
            <span className="text-xs text-slate-500">按 PV</span>
          </div>
          <div className="bg-white rounded-lg border border-slate-200/80 shadow-sm p-4 mb-4 h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={topPagesRows}
                layout="vertical"
                margin={{ top: 4, right: 16, left: 8, bottom: 4 }}
              >
                <XAxis type="number" hide />
                <YAxis
                  type="category"
                  dataKey="page"
                  width={88}
                  tick={{ fontSize: 11 }}
                  stroke="#64748b"
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '12px' }}
                  formatter={(v: number) => [v.toLocaleString(), 'PV']}
                />
                <Bar dataKey="views" fill="#0284c7" radius={[0, 4, 4, 0]} name="浏览量" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <AdminDataTable
            caption="页面表现明细"
            dense
            rowKey={(r) => r.page}
            columns={[
              { key: 'page', header: '页面标识', render: (r) => <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">{r.page}</code> },
              { key: 'pv', header: 'PV', className: 'text-right tabular-nums', render: (r) => r.views.toLocaleString() },
              { key: 'bo', header: '跳出率', className: 'text-right', render: (r) => r.bounce },
            ]}
            rows={topPagesRows}
          />
        </div>
      </div>
    </div>
  );
}
