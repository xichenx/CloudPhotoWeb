import { useEffect, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Eye, EyeOff, LayoutDashboard, Loader2 } from 'lucide-react';
import { adminAuthLogin } from '../../lib/adminAuthApi';
import { getAdminToken, setAdminSession, type AdminUserBrief } from '../../lib/adminToken';
import { useAdminAnalyticsContext } from '../../context/AdminAnalyticsContext';

function toBrief(u: { id: string; username: string; email: string; role: string }): AdminUserBrief {
  return { id: u.id, username: u.username, email: u.email, role: u.role };
}

export default function AdminLogin() {
  const navigate = useNavigate();
  const location = useLocation();
  const { bumpToken } = useAdminAnalyticsContext();
  const from = (location.state as { from?: string } | null)?.from ?? '/admin';

  const [account, setAccount] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (getAdminToken()) {
      navigate(from, { replace: true });
    }
  }, [from, navigate]);

  useEffect(() => {
    const em = (location.state as { email?: string } | null)?.email;
    if (em) {
      setAccount(em);
    }
  }, [location.state]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const data = await adminAuthLogin(account.trim(), password);
      setAdminSession(data.accessToken, data.refreshToken, toBrief(data.user));
      bumpToken();
      navigate(from === '/admin/login' ? '/admin' : from, { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : '登录失败');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-100 to-slate-200/90 flex flex-col items-center justify-center p-4 text-slate-800">
      <div className="w-full max-w-[400px] rounded-2xl border border-slate-200/80 bg-white shadow-lg shadow-slate-300/40 overflow-hidden">
        <div className="bg-[#0f172a] px-6 py-8 text-center">
          <div className="inline-flex w-12 h-12 rounded-xl bg-sky-600 items-center justify-center mb-3 shadow-lg shadow-sky-900/30">
            <LayoutDashboard className="w-6 h-6 text-white" strokeWidth={2} />
          </div>
          <h1 className="text-lg font-semibold text-white tracking-tight">CloudPhoto 运营后台</h1>
          <p className="text-xs text-slate-400 mt-1.5">使用管理员邮箱与密码登录</p>
        </div>
        <form onSubmit={onSubmit} className="p-6 space-y-4">
          {error && (
            <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-800" role="alert">
              {error}
            </div>
          )}
          <div>
            <label htmlFor="admin-login-email" className="block text-xs font-medium text-slate-600 mb-1.5">
              邮箱
            </label>
            <input
              id="admin-login-email"
              type="email"
              autoComplete="username"
              required
              value={account}
              onChange={(e) => setAccount(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-slate-50/50 px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/30 focus:border-sky-500"
              placeholder="admin@example.com"
            />
          </div>
          <div>
            <label htmlFor="admin-login-password" className="block text-xs font-medium text-slate-600 mb-1.5">
              密码
            </label>
            <div className="relative">
              <input
                id="admin-login-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-slate-50/50 pl-3 pr-11 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/30 focus:border-sky-500"
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute inset-y-0 right-0 flex items-center px-3 text-slate-500 hover:text-slate-800"
                aria-label={showPassword ? '隐藏密码' : '显示密码'}
              >
                {showPassword ? <EyeOff className="w-4 h-4" strokeWidth={2} /> : <Eye className="w-4 h-4" strokeWidth={2} />}
              </button>
            </div>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 rounded-lg bg-sky-600 hover:bg-sky-500 disabled:opacity-60 text-white text-sm font-semibold py-2.5 shadow-sm transition-colors"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                登录中…
              </>
            ) : (
              '登录'
            )}
          </button>
          <p className="text-center text-xs text-slate-500">
            还没有账号？
            <Link to="/admin/register" className="text-sky-700 hover:text-sky-800 font-medium ml-1">
              注册管理员
            </Link>
          </p>
        </form>
      </div>
      <p className="mt-6 text-[11px] text-slate-500 max-w-md text-center leading-relaxed">
        仅限已开通 ADMIN 权限的账号。若环境未配置注册密钥，请联系运维在服务端设置 APP_ADMIN_REGISTER_SECRET 后再注册。
      </p>
    </div>
  );
}
