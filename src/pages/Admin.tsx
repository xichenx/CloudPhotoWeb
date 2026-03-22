import { useEffect, useMemo, useState } from 'react';
import {
  Routes,
  Route,
  NavLink,
  useLocation,
  useNavigate,
  Navigate,
  Outlet,
} from 'react-router-dom';
import {
  LayoutDashboard,
  BarChart3,
  Activity,
  Menu,
  X,
  Shield,
  RefreshCw,
  LogOut,
} from 'lucide-react';
import AdminOverview from './admin/AdminOverview';
import AdminEvents from './admin/AdminEvents';
import AdminTraffic from './admin/AdminTraffic';
import AdminLogin from './admin/AdminLogin';
import AdminRegister from './admin/AdminRegister';
import { AdminAnalyticsProvider, useAdminAnalyticsContext } from '../context/AdminAnalyticsContext';
import { clearAdminSession, getAdminToken, getAdminUser } from '../lib/adminToken';

const nav = [
  { to: '/admin', end: true, icon: LayoutDashboard, label: '数据概览' },
  { to: '/admin/events', end: false, icon: Activity, label: '事件分析' },
  { to: '/admin/traffic', end: false, icon: BarChart3, label: '流量与网络' },
];

function formatNow(d: Date) {
  return d.toLocaleString('zh-CN', {
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function RequireAdminAuth() {
  const location = useLocation();
  if (!getAdminToken()) {
    return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />;
  }
  return <Outlet />;
}

function AdminLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { bumpToken } = useAdminAnalyticsContext();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [noticeOpen, setNoticeOpen] = useState(true);
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  const adminUser = useMemo(() => getAdminUser(), [location.pathname]);

  const pageHint = useMemo(() => {
    if (location.pathname.startsWith('/admin/events')) {
      return '事件分析';
    }
    if (location.pathname.startsWith('/admin/traffic')) {
      return '流量与网络';
    }
    return '数据概览';
  }, [location.pathname]);

  const onLogout = () => {
    clearAdminSession();
    bumpToken();
    navigate('/admin/login', { replace: true });
  };

  return (
    <div className="min-h-screen bg-[#f1f5f9] flex text-slate-800">
      {sidebarOpen && (
        <button
          type="button"
          className="fixed inset-0 bg-slate-900/50 z-40 lg:hidden"
          aria-label="关闭菜单"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`
          w-56 shrink-0 bg-[#0f172a] text-slate-200 flex flex-col fixed inset-y-0 left-0 z-50
          border-r border-slate-800/80 transition-transform duration-200 ease-out
          lg:translate-x-0
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        <div className="h-14 flex items-center gap-2.5 px-4 border-b border-slate-800/80">
          <div className="w-9 h-9 rounded-lg bg-sky-600 flex items-center justify-center shadow-sm shadow-sky-900/40">
            <LayoutDashboard className="w-[18px] h-[18px] text-white" strokeWidth={2} />
          </div>
          <div className="min-w-0 flex-1">
            <div className="font-semibold text-white text-sm tracking-tight truncate">CloudPhoto</div>
            <div className="text-[11px] text-slate-500 uppercase tracking-wider">运营数据中心</div>
          </div>
          <button
            type="button"
            className="lg:hidden p-1.5 rounded-md text-slate-400 hover:bg-slate-800 hover:text-white"
            aria-label="关闭侧栏"
            onClick={() => setSidebarOpen(false)}
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <nav className="flex-1 py-4 px-2.5 space-y-0.5 overflow-y-auto scrollbar-thin">
          {nav.map(({ to, end, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-sky-600 text-white shadow-sm'
                    : 'text-slate-400 hover:bg-slate-800/80 hover:text-white'
                }`
              }
            >
              <Icon className="w-[18px] h-[18px] shrink-0 opacity-90" strokeWidth={2} />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="p-2.5 border-t border-slate-800/80 space-y-2">
          <div className="rounded-md bg-slate-800/50 border border-slate-700/60 px-3 py-2.5 space-y-2">
            <p className="text-[11px] text-slate-500 font-medium uppercase tracking-wider">当前账号</p>
            <p className="text-xs text-slate-200 truncate" title={adminUser?.email}>
              {adminUser?.email ?? '—'}
            </p>
            <p className="text-[11px] text-slate-500 truncate">{adminUser?.username}</p>
            <button
              type="button"
              onClick={onLogout}
              className="w-full flex items-center justify-center gap-1.5 rounded-md bg-slate-700/80 hover:bg-slate-700 text-slate-200 text-[11px] font-medium py-2"
            >
              <LogOut className="w-3.5 h-3.5" />
              退出登录
            </button>
          </div>
          <div className="px-3 py-2 rounded-md bg-slate-800/40 text-[11px] text-slate-500 leading-relaxed">
            已使用登录态访问 <strong className="text-emerald-400 font-medium">实时统计 API</strong>。
          </div>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0 lg:pl-56">
        <header className="h-14 bg-white border-b border-slate-200 flex items-center px-4 sm:px-6 gap-3 sticky top-0 z-30 shadow-sm shadow-slate-200/40">
          <button
            type="button"
            className="lg:hidden p-2 rounded-lg hover:bg-slate-100 text-slate-600 border border-transparent hover:border-slate-200"
            aria-label="打开菜单"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="w-5 h-5" />
          </button>
          <div className="min-w-0 flex-1">
            <p className="text-xs text-slate-500 truncate">
              <span className="text-slate-700 font-medium">{pageHint}</span>
              <span className="mx-1.5 text-slate-300">·</span>
              App 行为与流量类指标，不含用户相册内容分析
            </p>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-xs text-slate-500 shrink-0">
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-100/80">
              <Shield className="w-3.5 h-3.5" />
              已登录
            </span>
            <span className="inline-flex items-center gap-1.5 tabular-nums text-slate-600">
              <RefreshCw className="w-3.5 h-3.5 text-slate-400" aria-hidden />
              {formatNow(now)}
            </span>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1600px] w-full mx-auto">
          {noticeOpen && (
            <div className="mb-6 rounded-lg border border-sky-200/80 bg-gradient-to-r from-sky-50 to-white px-4 py-3 text-sm text-slate-700 shadow-sm">
              <div className="flex gap-3">
                <Shield className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-slate-900">数据范围与合规说明</p>
                  <p className="mt-1 text-slate-600 leading-relaxed text-[13px]">
                    本控制台用于查看客户端上报的<strong className="font-medium text-slate-800"> 使用与稳定性类技术数据</strong>
                    （页面浏览、点击、曝光、网络流量汇总等），支撑产品与运维分析；
                    <strong className="font-medium text-slate-800"> 不对用户照片内容做分析或画像</strong>。
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setNoticeOpen(false)}
                  className="shrink-0 text-slate-400 hover:text-slate-600 p-1 rounded-md hover:bg-sky-100/80"
                  aria-label="收起说明"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
          {!noticeOpen && (
            <button
              type="button"
              onClick={() => setNoticeOpen(true)}
              className="mb-4 text-xs text-sky-700 hover:text-sky-800 font-medium"
            >
              显示数据范围说明
            </button>
          )}
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default function Admin() {
  return (
    <AdminAnalyticsProvider>
      <Routes>
        <Route path="login" element={<AdminLogin />} />
        <Route path="register" element={<AdminRegister />} />
        <Route element={<RequireAdminAuth />}>
          <Route element={<AdminLayout />}>
            <Route index element={<AdminOverview />} />
            <Route path="events" element={<AdminEvents />} />
            <Route path="traffic" element={<AdminTraffic />} />
            <Route path="*" element={<Navigate to="/admin" replace />} />
          </Route>
        </Route>
      </Routes>
    </AdminAnalyticsProvider>
  );
}
