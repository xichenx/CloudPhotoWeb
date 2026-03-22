import { useEffect, useMemo, useState } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  BarChart,
  Bar,
  Cell,
} from 'recharts';
import { Activity, Download, Filter, Layers } from 'lucide-react';
import { AdminKpiCard } from '../../components/admin/AdminKpiCard';
import { AdminPageHeader } from '../../components/admin/AdminPageHeader';
import { AdminDataTable } from '../../components/admin/AdminDataTable';
import { useAdminAnalyticsContext } from '../../context/AdminAnalyticsContext';
import { getAdminToken } from '../../lib/adminToken';
import {
  fetchConversion,
  fetchEventStream,
  fetchEventsDaily,
  fetchEventsByPage,
  fetchOverview,
  rangeToFromTo,
  shortDateLabel,
  type DateRangeKey,
} from '../../lib/adminAnalyticsClient';

const typeColors: Record<string, string> = {
  PAGE_VIEW: 'bg-sky-100 text-sky-800 ring-1 ring-sky-200/80',
  CLICK: 'bg-amber-100 text-amber-900 ring-1 ring-amber-200/80',
  EXPOSURE: 'bg-emerald-100 text-emerald-900 ring-1 ring-emerald-200/80',
};

const DEMO_HOURLY = [
  { time: '00:00', count: 120 },
  { time: '04:00', count: 80 },
  { time: '08:00', count: 320 },
  { time: '12:00', count: 480 },
  { time: '16:00', count: 390 },
  { time: '20:00', count: 520 },
  { time: '24:00', count: 180 },
];
const DEMO_RECENT = [
  { id: 1, type: 'PAGE_VIEW', page: 'album_list', platform: 'iOS', time: '演示', extra: '-' },
];
const DEMO_FUNNEL = [
  { step: '启动 / 首页', count: 10000, rate: '100%', step1: 10000 },
  { step: '进入相册列表', count: 6200, rate: '62%', step1: 10000 },
  { step: '打开照片详情', count: 2800, rate: '28%', step1: 10000 },
];
const DEMO_TOP = [
  { page: 'album_list', events: 4280 },
  { page: 'photo_detail', events: 3120 },
  { page: 'home', events: 2890 },
];
const barColors = ['#0284c7', '#0ea5e9', '#38bdf8', '#7dd3fc'];

function relTime(ms: number): string {
  const d = Date.now() - ms;
  if (d < 60_000) {
    return `${Math.max(1, Math.floor(d / 1000))} 秒前`;
  }
  if (d < 3600_000) {
    return `${Math.floor(d / 60_000)} 分钟前`;
  }
  if (d < 86400_000) {
    return `${Math.floor(d / 3600_000)} 小时前`;
  }
  return new Date(ms).toLocaleString('zh-CN');
}

export default function AdminEvents() {
  const { tokenVersion } = useAdminAnalyticsContext();
  const [dateRange, setDateRange] = useState<DateRangeKey>('week');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dailyTotals, setDailyTotals] = useState<{ name: string; total: number }[]>([]);
  const [funnelSteps, setFunnelSteps] = useState<
    { step: string; count: number; rate: string; step1: number }[]
  >([]);
  const [topPages, setTopPages] = useState<{ page: string; events: number }[]>([]);
  const [streamRows, setStreamRows] = useState<
    { id: number; type: string; page: string; platform: string; time: string; extra: string }[]
  >([]);
  const [evTotal, setEvTotal] = useState(0);
  const [pageViewCount, setPageViewCount] = useState(0);
  const [topPageCount, setTopPageCount] = useState(0);

  const { from, to } = useMemo(() => rangeToFromTo(dateRange), [dateRange]);
  const token = getAdminToken();
  const live = Boolean(token);

  useEffect(() => {
    if (!token) {
      setDailyTotals([]);
      setFunnelSteps([]);
      setTopPages([]);
      setStreamRows([]);
      setError(null);
      return;
    }
    let cancelled = false;
    (async () => {
      setLoading(true);
      setError(null);
      try {
        const [ov, ed, bp, conv, st] = await Promise.all([
          fetchOverview(token, from, to, 'ALL'),
          fetchEventsDaily(token, from, to, 'ALL'),
          fetchEventsByPage(token, from, to, 8, 'ALL'),
          fetchConversion(token, from, to, 'ALL'),
          fetchEventStream(token, from, to, 1, 15, undefined, 'ALL'),
        ]);
        if (cancelled) {
          return;
        }
        setEvTotal(ov.events.totalInPeriod);
        setPageViewCount(ov.events.pageView);
        setTopPageCount(bp.rows.length);
        setDailyTotals(
          ed.rows.map((r) => ({
            name: shortDateLabel(r.date),
            total: r.total,
          }))
        );
        setFunnelSteps(
          conv.funnels.map((fn) => ({
            step: fn.name,
            count: fn.step2Users,
            rate: fn.conversionPercent != null ? `${fn.conversionPercent}%` : '—',
            step1: fn.step1Users,
          }))
        );
        setTopPages(bp.rows.map((r) => ({ page: r.pageKey, events: Number(r.pv) })));
        setStreamRows(
          st.items.map((it) => ({
            id: it.id,
            type: it.eventType,
            page: it.page ?? '—',
            platform: it.platform ?? '—',
            time: relTime(it.eventTime),
            extra: it.elementId ?? '—',
          }))
        );
      } catch (e) {
        if (!cancelled) {
          setError(e instanceof Error ? e.message : '加载失败');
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
  }, [token, tokenVersion, from, to]);

  const rangeLabel = useMemo(() => {
    if (dateRange === 'today') {
      return '今日';
    }
    if (dateRange === 'month') {
      return '近 30 天';
    }
    return '近 7 天';
  }, [dateRange]);

  const chartDaily = live && dailyTotals.length > 0 ? dailyTotals : DEMO_HOURLY.map((d) => ({ name: d.time, total: d.count }));
  const totalForKpi = chartDaily.reduce((s, d) => s + d.total, 0);
  const funnelData = live && funnelSteps.length > 0 ? funnelSteps : DEMO_FUNNEL;
  const topPagesByEvent = live && topPages.length > 0 ? topPages : DEMO_TOP;
  const recentEvents = live && streamRows.length > 0 ? streamRows : DEMO_RECENT;

  const funnelMaxCount = useMemo(() => {
    const m = Math.max(1, ...funnelData.map((r) => r.count));
    return m;
  }, [funnelData]);
  const funnelBarWidthPct = (row: (typeof funnelData)[0]) =>
    `${Math.min(100, (row.count / funnelMaxCount) * 100)}%`;

  return (
    <div className="animate-fade-in">
      <AdminPageHeader
        title="事件分析"
        description="事件按日趋势、转化漏斗、页面 PV 排行与原始流；数据来自 /api/admin/analytics（需管理员 Token）。"
        breadcrumbs={[{ label: '事件分析' }]}
        actions={
          <>
            <button
              type="button"
              className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-200 bg-white text-slate-700 text-sm font-medium hover:bg-slate-50 shadow-sm"
            >
              <Filter className="w-4 h-4 text-slate-500" />
              筛选维度
            </button>
            <button
              type="button"
              className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 shadow-sm"
            >
              <Download className="w-4 h-4" />
              导出 CSV
            </button>
          </>
        }
      />

      <div className="flex flex-wrap items-center gap-3 mb-6 -mt-2">
        <label className="text-xs text-slate-500 sr-only" htmlFor="admin-event-range">
          时间范围
        </label>
        <select
          id="admin-event-range"
          value={dateRange}
          onChange={(e) => setDateRange(e.target.value as DateRangeKey)}
          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 shadow-sm focus:ring-2 focus:ring-sky-500/30 focus:border-sky-500 outline-none"
        >
          <option value="today">今日</option>
          <option value="week">近 7 天</option>
          <option value="month">近 30 天</option>
        </select>
        <span className="text-xs text-slate-500">
          当前视图：<span className="font-medium text-slate-700">{rangeLabel}</span>
          {live ? ' · API' : ' · 演示'}
        </span>
      </div>

      {error && (
        <div className="mb-4 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">{error}</div>
      )}
      {loading && <p className="mb-4 text-sm text-slate-500">加载中…</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <AdminKpiCard
          label={live ? '事件总量（周期）' : '事件总量（样例日）'}
          value={live ? evTotal.toLocaleString() : totalForKpi.toLocaleString()}
          subLabel={live ? '曝光+点击+浏览' : '所选趋势图各时点合计'}
          deltaValue="—"
          deltaLabel="环比见概览页"
          deltaTone="neutral"
          icon={Activity}
          iconClassName="bg-sky-600"
        />
        <AdminKpiCard
          label="PAGE_VIEW 条数"
          value={live ? pageViewCount.toLocaleString() : '24'}
          subLabel={live ? '当前周期' : '有上报的 page 字段（演示）'}
          deltaValue="—"
          deltaLabel=""
          deltaTone="neutral"
          icon={Layers}
          iconClassName="bg-indigo-600"
        />
        <AdminKpiCard
          label="TOP 页面数"
          value={live ? String(topPageCount) : '4'}
          subLabel={live ? 'by-page 接口返回条数' : '演示'}
          deltaValue="—"
          deltaLabel=""
          deltaTone="neutral"
          icon={Activity}
          iconClassName="bg-slate-600"
        />
        <AdminKpiCard
          label="漏斗条数"
          value={live ? String(funnelData.length) : '3'}
          subLabel={live ? '转化接口' : '演示'}
          deltaValue="—"
          deltaLabel=""
          deltaTone="neutral"
          icon={Activity}
          iconClassName="bg-rose-500"
        />
      </div>

      <div className="grid xl:grid-cols-3 gap-6 mb-8">
        <div className="xl:col-span-2 bg-white rounded-lg border border-slate-200/80 shadow-sm p-5 sm:p-6">
          <h2 className="text-base font-semibold text-slate-900 mb-1">
            {live ? '事件量按日趋势' : '事件量分时趋势（演示）'}
          </h2>
          <p className="text-xs text-slate-500 mb-5">
            {live ? '周期内每日事件总数' : '用于发现高峰时段与发布/活动后的脉冲'}
          </p>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartDaily} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} stroke="#94a3b8" tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 11 }} stroke="#94a3b8" tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '12px' }}
                  formatter={(value: number) => [value, '事件数']}
                />
                <Line
                  type="monotone"
                  dataKey="total"
                  stroke="#0284c7"
                  strokeWidth={2}
                  dot={{ r: 3, fill: '#0284c7', strokeWidth: 0 }}
                  activeDot={{ r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-slate-200/80 shadow-sm p-5 sm:p-6">
          <h2 className="text-base font-semibold text-slate-900 mb-1">
            {live ? '转化漏斗（API）' : '关键路径漏斗（演示）'}
          </h2>
          <p className="text-xs text-slate-500 mb-4">
            {live ? '与 /analytics/conversion 一致' : '相对首步转化率，便于产品与增长复盘'}
          </p>
          <ul className="space-y-4">
            {funnelData.map((row) => (
              <li key={row.step}>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-slate-700 font-medium">{row.step}</span>
                  <span className="tabular-nums text-slate-600">
                    {row.count.toLocaleString()}
                    <span className="text-slate-400 ml-2">{row.rate}</span>
                  </span>
                </div>
                <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-sky-600 to-sky-400"
                    style={{ width: funnelBarWidthPct(row) }}
                  />
                </div>
                {row.step1 > 0 && (
                  <p className="text-[11px] text-slate-400 mt-1">
                    基数（step1）：{row.step1.toLocaleString()} 人
                  </p>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-lg border border-slate-200/80 shadow-sm p-5 sm:p-6">
          <h2 className="text-base font-semibold text-slate-900 mb-1">页面 PV TOP</h2>
          <p className="text-xs text-slate-500 mb-4">来自 PAGE_VIEW 聚合</p>
          <div className="h-[240px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topPagesByEvent} layout="vertical" margin={{ top: 4, right: 16, left: 4, bottom: 4 }}>
                <XAxis type="number" hide />
                <YAxis
                  type="category"
                  dataKey="page"
                  width={92}
                  tick={{ fontSize: 11 }}
                  stroke="#64748b"
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '12px' }}
                  formatter={(v: number) => [v.toLocaleString(), 'PV']}
                />
                <Bar dataKey="events" radius={[0, 4, 4, 0]}>
                  {topPagesByEvent.map((_, i) => (
                    <Cell key={i} fill={barColors[i % barColors.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-slate-200/80 shadow-sm p-5 sm:p-6">
          <h2 className="text-base font-semibold text-slate-900 mb-1">事件类型说明</h2>
          <p className="text-xs text-slate-500 mb-4">与客户端埋点字典保持一致</p>
          <ul className="space-y-3 text-sm text-slate-600">
            <li className="flex gap-3">
              <span className="w-2 h-2 rounded-full bg-sky-500 mt-1.5 shrink-0" />
              <div>
                <span className="font-medium text-slate-800">PAGE_VIEW</span> — 页面进入或 Tab 可见后的浏览。
              </div>
            </li>
            <li className="flex gap-3">
              <span className="w-2 h-2 rounded-full bg-amber-500 mt-1.5 shrink-0" />
              <div>
                <span className="font-medium text-slate-800">CLICK</span> — 可点击元素的交互，带 elementId。
              </div>
            </li>
            <li className="flex gap-3">
              <span className="w-2 h-2 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
              <div>
                <span className="font-medium text-slate-800">EXPOSURE</span> — 列表或运营位曝光。
              </div>
            </li>
          </ul>
          <p className="text-xs text-slate-500 mt-5 pt-4 border-t border-slate-100 leading-relaxed">
            上报：<code className="text-[11px] bg-slate-100 px-1 rounded">POST /api/events</code>
            ；管理端统计：<code className="text-[11px] bg-slate-100 px-1 rounded">GET /api/admin/analytics/*</code>
          </p>
        </div>
      </div>

      <div>
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 mb-3">
          <div>
            <h2 className="text-base font-semibold text-slate-900">最近事件流</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {live ? `/events/stream 分页 · 不含 extra` : '原始流水样例'}
            </p>
          </div>
        </div>
        <AdminDataTable
          caption="最近事件"
          rowKey={(r) => r.id}
          columns={[
            {
              key: 'type',
              header: '类型',
              render: (r) => (
                <span
                  className={`inline-flex px-2 py-0.5 rounded text-xs font-semibold ${
                    typeColors[r.type] ?? 'bg-slate-100 text-slate-700'
                  }`}
                >
                  {r.type}
                </span>
              ),
            },
            {
              key: 'page',
              header: '页面',
              render: (r) => <code className="text-xs bg-slate-50 px-1.5 py-0.5 rounded text-slate-800">{r.page}</code>,
            },
            {
              key: 'extra',
              header: 'elementId',
              render: (r) => <span className="text-slate-600 font-mono text-xs">{r.extra}</span>,
            },
            { key: 'platform', header: '平台', render: (r) => r.platform },
            { key: 'time', header: '时间', className: 'text-slate-500', render: (r) => r.time },
          ]}
          rows={recentEvents}
        />
      </div>
    </div>
  );
}
