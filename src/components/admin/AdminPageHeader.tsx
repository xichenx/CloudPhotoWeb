import type { ReactNode } from 'react';

type Crumb = { label: string };

type AdminPageHeaderProps = {
  title: string;
  description?: string;
  breadcrumbs: Crumb[];
  actions?: ReactNode;
  meta?: ReactNode;
};

export function AdminPageHeader({ title, description, breadcrumbs, actions, meta }: AdminPageHeaderProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between border-b border-slate-200 pb-5 mb-6">
      <div className="min-w-0">
        <nav className="text-xs text-slate-500 mb-2" aria-label="面包屑">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <span className="font-medium text-slate-600">管理后台</span>
            </li>
            {breadcrumbs.map((c, i) => (
              <li key={`${c.label}-${i}`} className="flex items-center gap-1.5">
                <span className="text-slate-300" aria-hidden>
                  /
                </span>
                <span className={i === breadcrumbs.length - 1 ? 'text-slate-800 font-medium' : ''}>{c.label}</span>
              </li>
            ))}
          </ol>
        </nav>
        <h1 className="text-xl sm:text-2xl font-semibold text-slate-900 tracking-tight">{title}</h1>
        {description && <p className="text-sm text-slate-600 mt-1 max-w-3xl leading-relaxed">{description}</p>}
        {meta && <div className="mt-3">{meta}</div>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2 shrink-0">{actions}</div>}
    </div>
  );
}
