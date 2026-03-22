import { useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
  CartesianGrid,
  ComposedChart,
  Line,
  Area,
} from 'recharts';
import { Wifi, Smartphone, TrendingUp, Gauge } from 'lucide-react';
import { AdminKpiCard } from '../../components/admin/AdminKpiCard';
import { AdminPageHeader } from '../../components/admin/AdminPageHeader';
import { AdminDataTable } from '../../components/admin/AdminDataTable';

const trafficData = [
  { date: '03-13', wifi: 120, mobile: 45 },
  { date: '03-14', wifi: 180, mobile: 62 },
  { date: '03-15', wifi: 95, mobile: 38 },
  { date: '03-16', wifi: 220, mobile: 88 },
  { date: '03-17', wifi: 160, mobile: 55 },
  { date: '03-18', wifi: 190, mobile: 72 },
  { date: '03-19', wifi: 140, mobile: 50 },
];

function formatMB(n: number) {
  return `${n} MB`;
}

export default function AdminTraffic() {
  const enriched = useMemo(
    () =>
      trafficData.map((d) => ({
        ...d,
        total: d.wifi + d.mobile,
        wifiPct: d.wifi + d.mobile > 0 ? ((d.wifi / (d.wifi + d.mobile)) * 100).toFixed(1) : '0',
      })),
    []
  );

  const totals = useMemo(() => {
    const wifiMb = trafficData.reduce((s, d) => s + d.wifi, 0);
    const mobileMb = trafficData.reduce((s, d) => s + d.mobile, 0);
    const all = wifiMb + mobileMb;
    const peak = enriched.reduce((best, d) => (d.total > best.total ? d : best), enriched[0]);
    return {
      wifiMb,
      mobileMb,
      all,
      wifiShare: all > 0 ? ((wifiMb / all) * 100).toFixed(1) : '0',
      peak,
    };
  }, [enriched]);

  return (
    <div className="animate-fade-in">
      <AdminPageHeader
        title="流量与网络"
        description="按网络类型拆分上传/下载估算量（MB），观察 WiFi 与蜂窝占比及总流量走势，辅助评估弱网体验与省流策略。"
        breadcrumbs={[{ label: '流量与网络' }]}
        actions={
          <button
            type="button"
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-200 bg-white text-slate-700 text-sm font-medium hover:bg-slate-50 shadow-sm"
          >
            下载明细
          </button>
        }
      />

      <div className="mb-6 rounded-lg border border-amber-200/90 bg-amber-50/90 px-4 py-3 text-sm text-amber-950">
        <p className="font-medium text-amber-900">当前为演示数据</p>
        <p className="mt-1 text-[13px] text-amber-900/85 leading-relaxed">
          管理端暂无「流量日报」类接口（<code className="text-xs bg-white/60 px-1 rounded">/api/admin/analytics</code>
          未覆盖网络流量汇总）。接入后端后可替换图表与 KPI。
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <AdminKpiCard
          label="总流量（近 7 日）"
          value={formatMB(totals.all)}
          subLabel="WiFi + 移动网络"
          deltaValue="+6.3%"
          deltaLabel="较上周期"
          deltaTone="positive"
          icon={TrendingUp}
          iconClassName="bg-sky-600"
        />
        <AdminKpiCard
          label="WiFi 流量"
          value={formatMB(totals.wifiMb)}
          subLabel={`占比 ${totals.wifiShare}%`}
          deltaValue="+4.1%"
          deltaLabel="较上周期"
          deltaTone="positive"
          icon={Wifi}
          iconClassName="bg-indigo-600"
        />
        <AdminKpiCard
          label="蜂窝网络流量"
          value={formatMB(totals.mobileMb)}
          subLabel={`占比 ${(100 - Number(totals.wifiShare)).toFixed(1)}%`}
          deltaValue="+9.0%"
          deltaLabel="较上周期（关注省流策略）"
          deltaTone="neutral"
          icon={Smartphone}
          iconClassName="bg-amber-500"
        />
        <AdminKpiCard
          label="峰值日"
          value={totals.peak ? formatMB(totals.peak.total) : '-'}
          subLabel={totals.peak ? `日期 ${totals.peak.date}` : ''}
          deltaLabel="当日总流量最高"
          deltaTone="neutral"
          icon={Gauge}
          iconClassName="bg-slate-700"
        />
      </div>

      <div className="grid xl:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-lg border border-slate-200/80 shadow-sm p-5 sm:p-6 xl:col-span-1">
          <h2 className="text-base font-semibold text-slate-900 mb-1">每日流量结构（MB）</h2>
          <p className="text-xs text-slate-500 mb-5">堆叠柱展示网络类型构成，便于对比单日波动</p>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={enriched} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="date" tick={{ fontSize: 11 }} stroke="#94a3b8" tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 11 }} stroke="#94a3b8" tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '12px' }}
                  formatter={(value: number, name: string) => [`${value} MB`, name === 'wifi' ? 'WiFi' : '移动网络']}
                />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Bar dataKey="wifi" stackId="a" fill="#0284c7" name="WiFi" radius={[0, 0, 0, 0]} />
                <Bar dataKey="mobile" stackId="a" fill="#f59e0b" name="移动网络" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-slate-200/80 shadow-sm p-5 sm:p-6 xl:col-span-1">
          <h2 className="text-base font-semibold text-slate-900 mb-1">总流量趋势与移动网络曲线</h2>
          <p className="text-xs text-slate-500 mb-5">面积强调总量，折线突出蜂窝侧变化</p>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={enriched} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="date" tick={{ fontSize: 11 }} stroke="#94a3b8" tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 11 }} stroke="#94a3b8" tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '12px' }} />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Area
                  type="monotone"
                  dataKey="total"
                  name="总流量 (MB)"
                  fill="#bae6fd"
                  stroke="#0284c7"
                  fillOpacity={0.35}
                />
                <Line type="monotone" dataKey="mobile" name="蜂窝 (MB)" stroke="#d97706" strokeWidth={2} dot={false} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-base font-semibold text-slate-900 mb-1">分日明细</h2>
        <p className="text-xs text-slate-500 mb-3">支持导出后在 Excel / BI 中做透视与同比</p>
        <AdminDataTable
          caption="每日流量明细"
          dense
          rowKey={(r) => r.date}
          columns={[
            { key: 'd', header: '日期', render: (r) => <span className="font-medium text-slate-800">{r.date}</span> },
            { key: 'w', header: 'WiFi (MB)', className: 'text-right', render: (r) => r.wifi.toLocaleString() },
            { key: 'm', header: '蜂窝 (MB)', className: 'text-right', render: (r) => r.mobile.toLocaleString() },
            { key: 't', header: '合计 (MB)', className: 'text-right font-medium', render: (r) => r.total.toLocaleString() },
            { key: 'p', header: 'WiFi 占比', className: 'text-right text-slate-600', render: (r) => `${r.wifiPct}%` },
          ]}
          rows={enriched}
        />
      </div>

      <p className="text-xs text-slate-500 mt-6 leading-relaxed">
        数据接口示例：<code className="text-[11px] bg-slate-100 px-1 rounded">/api/traffic</code>
        ；生产环境请按用户/设备聚合策略脱敏，并设置合理的缓存与分页。
      </p>
    </div>
  );
}
