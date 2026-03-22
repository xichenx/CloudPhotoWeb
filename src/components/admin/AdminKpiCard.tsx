import type { LucideIcon } from 'lucide-react';

type AdminKpiCardProps = {
  label: string;
  value: string;
  subLabel?: string;
  /** 环比/同比说明，如「较上周」 */
  deltaLabel?: string;
  /** 带符号的变化文案，如 +12.3% */
  deltaValue?: string;
  /** 正向为绿，负向为红，中性为灰 */
  deltaTone?: 'positive' | 'negative' | 'neutral';
  icon: LucideIcon;
  iconClassName: string;
};

const toneClass: Record<NonNullable<AdminKpiCardProps['deltaTone']>, string> = {
  positive: 'text-emerald-600',
  negative: 'text-rose-600',
  neutral: 'text-slate-500',
};

export function AdminKpiCard({
  label,
  value,
  subLabel,
  deltaLabel,
  deltaValue,
  deltaTone = 'neutral',
  icon: Icon,
  iconClassName,
}: AdminKpiCardProps) {
  return (
    <div className="bg-white rounded-lg border border-slate-200/80 shadow-sm p-5 hover:border-slate-300/90 transition-colors">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">{label}</p>
          <p className="text-2xl font-semibold tabular-nums text-slate-900 mt-1.5 tracking-tight">{value}</p>
          {subLabel && <p className="text-xs text-slate-500 mt-1">{subLabel}</p>}
          {(deltaLabel || deltaValue) && (
            <p className="text-xs mt-2 flex flex-wrap items-center gap-x-2 gap-y-0.5">
              {deltaValue && (
                <span className={`font-semibold tabular-nums ${toneClass[deltaTone]}`}>{deltaValue}</span>
              )}
              {deltaLabel && <span className="text-slate-500">{deltaLabel}</span>}
            </p>
          )}
        </div>
        <div
          className={`shrink-0 w-11 h-11 rounded-lg flex items-center justify-center ${iconClassName}`}
          aria-hidden
        >
          <Icon className="w-5 h-5 text-white" strokeWidth={1.75} />
        </div>
      </div>
    </div>
  );
}
