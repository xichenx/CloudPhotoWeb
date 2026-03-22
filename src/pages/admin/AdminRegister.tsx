import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, LayoutDashboard, Loader2 } from 'lucide-react';
import { adminAuthRegister } from '../../lib/adminAuthApi';
import { getAdminToken } from '../../lib/adminToken';

export default function AdminRegister() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [registerSecret, setRegisterSecret] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showRegisterSecret, setShowRegisterSecret] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (getAdminToken()) {
      navigate('/admin', { replace: true });
    }
  }, [navigate]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await adminAuthRegister({
        username: username.trim(),
        email: email.trim(),
        password,
        registerSecret: registerSecret.trim(),
      });
      setDone(true);
      setPassword('');
      setRegisterSecret('');
    } catch (err) {
      setError(err instanceof Error ? err.message : '注册失败');
    } finally {
      setLoading(false);
    }
  };

  const goLogin = () => {
    navigate('/admin/login', { replace: true, state: { email: email.trim() } });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-100 to-slate-200/90 flex flex-col items-center justify-center p-4 text-slate-800">
      <div className="w-full max-w-[440px] rounded-2xl border border-slate-200/80 bg-white shadow-lg shadow-slate-300/40 overflow-hidden">
        <div className="bg-[#0f172a] px-6 py-8 text-center">
          <div className="inline-flex w-12 h-12 rounded-xl bg-sky-600 items-center justify-center mb-3 shadow-lg shadow-sky-900/30">
            <LayoutDashboard className="w-6 h-6 text-white" strokeWidth={2} />
          </div>
          <h1 className="text-lg font-semibold text-white tracking-tight">注册管理员</h1>
          <p className="text-xs text-slate-400 mt-1.5">需与服务端注册密钥一致，非公开开放</p>
        </div>
        <form onSubmit={onSubmit} className="p-6 space-y-4">
          {done && (
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-900">
              注册成功。请使用邮箱与密码登录。
              <button
                type="button"
                onClick={goLogin}
                className="block mt-2 text-sky-700 font-semibold hover:text-sky-800 text-sm"
              >
                前往登录
              </button>
            </div>
          )}
          {error && (
            <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-800" role="alert">
              {error}
            </div>
          )}
          <div>
            <label htmlFor="admin-reg-user" className="block text-xs font-medium text-slate-600 mb-1.5">
              用户名
            </label>
            <input
              id="admin-reg-user"
              type="text"
              autoComplete="username"
              required
              minLength={3}
              maxLength={64}
              disabled={done}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-slate-50/50 px-3 py-2.5 text-sm disabled:opacity-60"
              placeholder="3–64 个字符"
            />
          </div>
          <div>
            <label htmlFor="admin-reg-email" className="block text-xs font-medium text-slate-600 mb-1.5">
              邮箱
            </label>
            <input
              id="admin-reg-email"
              type="email"
              autoComplete="email"
              required
              disabled={done}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-slate-50/50 px-3 py-2.5 text-sm disabled:opacity-60"
              placeholder="admin@example.com"
            />
          </div>
          <div>
            <label htmlFor="admin-reg-pass" className="block text-xs font-medium text-slate-600 mb-1.5">
              密码
            </label>
            <div className="relative">
              <input
                id="admin-reg-pass"
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
                required
                minLength={8}
                maxLength={128}
                disabled={done}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-slate-50/50 pl-3 pr-11 py-2.5 text-sm disabled:opacity-60"
                placeholder="至少 8 位"
              />
              <button
                type="button"
                disabled={done}
                onClick={() => setShowPassword((v) => !v)}
                className="absolute inset-y-0 right-0 flex items-center px-3 text-slate-500 hover:text-slate-800 disabled:opacity-40"
                aria-label={showPassword ? '隐藏密码' : '显示密码'}
              >
                {showPassword ? <EyeOff className="w-4 h-4" strokeWidth={2} /> : <Eye className="w-4 h-4" strokeWidth={2} />}
              </button>
            </div>
          </div>
          <div>
            <label htmlFor="admin-reg-secret" className="block text-xs font-medium text-slate-600 mb-1.5">
              注册密钥
            </label>
            <div className="relative">
              <input
                id="admin-reg-secret"
                type={showRegisterSecret ? 'text' : 'password'}
                autoComplete="off"
                required
                minLength={16}
                maxLength={256}
                disabled={done}
                value={registerSecret}
                onChange={(e) => setRegisterSecret(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-slate-50/50 pl-3 pr-11 py-2.5 text-sm font-mono disabled:opacity-60"
                placeholder="与 APP_ADMIN_REGISTER_SECRET 一致"
              />
              <button
                type="button"
                disabled={done}
                onClick={() => setShowRegisterSecret((v) => !v)}
                className="absolute inset-y-0 right-0 flex items-center px-3 text-slate-500 hover:text-slate-800 disabled:opacity-40"
                aria-label={showRegisterSecret ? '隐藏注册密钥' : '显示注册密钥'}
              >
                {showRegisterSecret ? <EyeOff className="w-4 h-4" strokeWidth={2} /> : <Eye className="w-4 h-4" strokeWidth={2} />}
              </button>
            </div>
            <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
              由运维配置在服务器环境变量，长度 16–256 字符；勿在公开场合传播。
            </p>
          </div>
          <button
            type="submit"
            disabled={loading || done}
            className="w-full flex items-center justify-center gap-2 rounded-lg bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white text-sm font-semibold py-2.5 shadow-sm transition-colors"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                提交中…
              </>
            ) : (
              '创建管理员账号'
            )}
          </button>
          <p className="text-center text-xs text-slate-500">
            已有账号？
            <Link to="/admin/login" className="text-sky-700 hover:text-sky-800 font-medium ml-1">
              去登录
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
