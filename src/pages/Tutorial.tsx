import { Routes, Route, Link, NavLink } from 'react-router-dom';
import { BookOpen } from 'lucide-react';
import ThemeToggle from '../components/ThemeToggle';
import { useTutorialAppClient } from '../context/TutorialAppContext';
import TutorialHome from './tutorial/TutorialHome';
import TutorialConnect from './tutorial/TutorialConnect';
import TutorialBackup from './tutorial/TutorialBackup';
import TutorialAlbum from './tutorial/TutorialAlbum';

const nav = [
  { to: '/tutorial', end: true, label: '首页' },
  { to: '/tutorial/connect', end: false, label: '连接云存储' },
  { to: '/tutorial/backup', end: false, label: '备份与同步' },
  { to: '/tutorial/album', end: false, label: '相册与标签' },
];

export default function Tutorial() {
  const isAppClient = useTutorialAppClient();

  return (
    <div
      className={`${isAppClient ? 'min-h-[100dvh]' : 'min-h-screen'} bg-slate-50 flex flex-col dark:bg-slate-950 ${
        isAppClient ? 'touch-manipulation' : ''
      }`}
    >
      {/* Header：网页端完整顶栏；App 端增加安全区并隐藏返回官网 */}
      <header
        className={`sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200 dark:bg-slate-900/95 dark:border-slate-800 ${
          isAppClient ? 'pt-[env(safe-area-inset-top,0px)]' : ''
        }`}
      >
        <div className="max-w-3xl mx-auto px-4 h-14 flex items-center justify-between gap-2">
          <Link
            to="/tutorial"
            className="flex items-center gap-2 text-slate-800 dark:text-zinc-100 font-display font-semibold min-w-0"
          >
            <BookOpen className="w-5 h-5 text-sky-600 shrink-0" />
            <span className="truncate">{isAppClient ? '使用帮助' : 'CloudPhoto 教程'}</span>
          </Link>
          <div className="flex items-center gap-2 shrink-0">
            <ThemeToggle />
            {!isAppClient && (
              <Link
                to="/"
                className="text-sky-600 dark:text-sky-400 text-sm font-medium hover:text-sky-700 dark:hover:text-sky-300"
              >
                返回官网
              </Link>
            )}
          </div>
        </div>
        <nav className="max-w-3xl mx-auto px-4 flex gap-1 overflow-x-auto scrollbar-thin py-2 border-t border-slate-100 dark:border-slate-800">
          {nav.map(({ to, end, label }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `shrink-0 rounded-lg font-medium transition-colors touch-manipulation ${
                  isAppClient ? 'px-3.5 py-2 text-[15px]' : 'px-3 py-1.5 text-sm'
                } ${
                  isActive
                    ? 'bg-sky-100 text-sky-700 dark:bg-sky-900/60 dark:text-sky-300'
                    : 'text-slate-600 hover:bg-slate-100 dark:text-zinc-400 dark:hover:bg-slate-800'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </header>

      <main
        className={`flex-1 max-w-3xl w-full mx-auto px-4 py-6 dark:text-zinc-300 ${
          isAppClient ? 'pb-[max(3rem,env(safe-area-inset-bottom,0px))]' : 'pb-12'
        }`}
      >
        <Routes>
          <Route index element={<TutorialHome />} />
          <Route path="connect" element={<TutorialConnect />} />
          <Route path="backup" element={<TutorialBackup />} />
          <Route path="album" element={<TutorialAlbum />} />
        </Routes>
      </main>
    </div>
  );
}
