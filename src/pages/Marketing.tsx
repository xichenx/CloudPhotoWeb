import { Link } from 'react-router-dom';
import clsx from 'clsx';
import {
  ArrowUpRight,
  Mountain,
  Database,
  RefreshCw,
  Search,
  Shield,
  Cloud,
  ChevronRight,
} from 'lucide-react';
import ThemeToggle from '../components/ThemeToggle';
import Reveal from '../components/Reveal';
import ScrollProgress from '../components/ScrollProgress';
import AppScreenshotCarousel from '../components/AppScreenshotCarousel';
import { useScrollY } from '../hooks/useScrollY';

const STORAGE_LOGO_NAMES = ['阿里云 OSS', '腾讯云 COS', '七牛', 'MinIO', 'S3'];

/** 产品旅程：三步流程 + 动感箭头 */
function FlowRibbon() {
  const steps = ['接入云存储', '备份与同步', '查找与整理'];
  return (
    <Reveal className="mt-14 max-w-3xl mx-auto px-2" delayMs={80}>
      <div className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white/70 px-4 py-6 shadow-lg shadow-sky-500/5 backdrop-blur-md dark:border-white/[0.08] dark:bg-white/[0.04] dark:shadow-emerald-900/20">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-sky-500/5 via-transparent to-emerald-500/5 dark:from-emerald-500/10 dark:to-cyan-500/5" />
        <p className="relative text-center text-[11px] font-mono uppercase tracking-[0.35em] text-slate-400 dark:text-zinc-500">
          使用旅程
        </p>
        <div className="relative mt-5 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center sm:justify-center sm:gap-2">
          {steps.map((label, i) => (
            <div key={label} className="flex items-center justify-center gap-3 sm:gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-sky-500 to-emerald-500 text-sm font-display font-bold text-white shadow-md shadow-sky-500/25">
                {i + 1}
              </span>
              <span className="text-sm font-semibold text-slate-800 dark:text-zinc-100">{label}</span>
              {i < steps.length - 1 && (
                <ChevronRight className="hidden h-5 w-5 shrink-0 text-sky-400/90 motion-safe:animate-pulse sm:block" aria-hidden />
              )}
            </div>
          ))}
        </div>
      </div>
    </Reveal>
  );
}

export default function Marketing() {
  const scrollY = useScrollY();
  const headerScrolled = scrollY > 12;

  return (
    <div className="marketing-site min-h-screen relative overflow-x-hidden bg-[#f2f2f7] text-slate-700 selection:bg-sky-200/80 selection:text-slate-900 dark:bg-[#030712] dark:text-zinc-300 dark:selection:bg-emerald-500/30 dark:selection:text-emerald-100">
      <ScrollProgress />

      {/* 背景 */}
      <div className="fixed inset-0 pointer-events-none" aria-hidden>
        <div className="absolute inset-0 bg-grid-fine-light dark:bg-grid-fine bg-[length:64px_64px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,black,transparent)]" />
        <div className="absolute top-[-30%] left-[-10%] w-[min(90vw,720px)] h-[min(90vw,720px)] rounded-full bg-sky-200/40 blur-[120px] dark:bg-emerald-600/20 dark:blur-[140px] animate-aurora motion-reduce:animate-none" />
        <div className="absolute bottom-[-25%] right-[-15%] w-[min(85vw,640px)] h-[min(85vw,640px)] rounded-full bg-cyan-200/35 blur-[110px] dark:bg-cyan-600/15 dark:blur-[130px] animate-aurora-slow motion-reduce:animate-none" />
      </div>

      {/* 顶栏 */}
      <header
        className={clsx(
          'fixed top-0 left-0 right-0 z-50 border-b backdrop-blur-xl transition-[box-shadow,background-color] duration-300 motion-reduce:transition-none',
          headerScrolled
            ? 'border-slate-200/95 bg-white/95 shadow-lg shadow-slate-900/5 dark:border-white/[0.08] dark:bg-[#030712]/92 dark:shadow-black/40'
            : 'border-slate-200/90 bg-white/85 dark:border-white/[0.06] dark:bg-[#030712]/80'
        )}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-[4.25rem] flex items-center justify-between gap-2">
          <Link to="/" className="flex items-center gap-3 group min-w-0">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-sky-600 group-hover:border-sky-300 transition-colors dark:border-white/10 dark:bg-white/[0.04] dark:text-emerald-400/90 dark:group-hover:border-emerald-500/30">
              <Mountain className="w-5 h-5" strokeWidth={1.5} />
            </span>
            <span className="font-display font-semibold text-lg text-slate-900 tracking-tight dark:text-zinc-100 truncate">
              CloudPhoto
            </span>
          </Link>
          <nav className="flex items-center gap-0.5 sm:gap-1 md:gap-2">
            <a
              href="#app-preview"
              className="hidden md:inline-flex px-2 py-2 text-sm text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors"
            >
              产品界面
            </a>
            <a
              href="#your-cloud"
              className="hidden lg:inline-flex px-2 py-2 text-sm text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors"
            >
              你的云
            </a>
            <a
              href="#backup-sync"
              className="hidden lg:inline-flex px-2 py-2 text-sm text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors"
            >
              备份与同步
            </a>
            <a
              href="#organize"
              className="hidden lg:inline-flex px-2 py-2 text-sm text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors"
            >
              整理与查找
            </a>
            <a
              href="#security"
              className="hidden sm:inline-flex px-2 py-2 text-sm text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-100 transition-colors"
            >
              安全
            </a>
            <ThemeToggle className="shrink-0" />
            <Link
              to="/tutorial"
              className="inline-flex items-center gap-1.5 ml-1 px-3 sm:px-4 py-2 rounded-full text-sm font-medium bg-sky-600 text-white hover:bg-sky-700 shadow-sm dark:text-[#030712] dark:bg-zinc-100 dark:hover:bg-white"
            >
              使用指南
              <ArrowUpRight className="w-3.5 h-3.5 opacity-80" />
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative pt-28 pb-12 sm:pt-36 sm:pb-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1
            className="font-display text-[2.1rem] sm:text-4xl md:text-5xl lg:text-[3.1rem] font-bold text-slate-900 leading-[1.12] tracking-tight max-w-4xl mx-auto opacity-0 animate-slide-up dark:text-zinc-50"
            style={{ animationDelay: '0.1s', animationFillMode: 'forwards' }}
          >
            备份、整理、查找你的照片
            <br />
            <span
              className="inline-block bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-600 bg-[length:200%_auto] bg-clip-text text-transparent motion-safe:animate-gradient-flow dark:from-emerald-200 dark:via-teal-200 dark:to-cyan-300"
            >
              全在你自己的云里
            </span>
          </h1>
          <p
            className="mt-6 text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed opacity-0 animate-slide-up dark:text-zinc-500"
            style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}
          >
            CloudPhoto 是移动端云相册应用。照片存入你配置的对象存储，我们不经手原图；多设备同步、相册与标签在 App 内完成。
          </p>
          <div
            className="mt-10 flex flex-wrap justify-center gap-4 opacity-0 animate-slide-up"
            style={{ animationDelay: '0.35s', animationFillMode: 'forwards' }}
          >
            <Link
              to="/tutorial"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-base font-semibold bg-sky-600 text-white hover:bg-sky-700 shadow-lg shadow-sky-500/25 dark:shadow-black/20"
            >
              查看使用指南
            </Link>
            <a
              href="#app-preview"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-base font-medium border border-slate-300 bg-white/80 text-slate-800 hover:bg-white dark:border-white/20 dark:bg-transparent dark:text-zinc-200 dark:hover:bg-white/5"
            >
              查看应用界面
            </a>
          </div>
          <p
            className="mt-14 text-sm text-slate-500 dark:text-zinc-500 opacity-0 animate-fade-in"
            style={{ animationDelay: '0.5s', animationFillMode: 'forwards' }}
          >
            支持主流对象存储，数据由你掌控
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs font-medium text-slate-600 dark:text-zinc-500">
            {STORAGE_LOGO_NAMES.map((name, i) => (
              <Reveal key={name} delayMs={i * 70} className="inline-block">
                <span className="inline-block px-3 py-1.5 rounded-lg bg-white border border-slate-200/90 shadow-sm transition-transform duration-300 hover:-translate-y-0.5 dark:bg-white/[0.04] dark:border-white/[0.06]">
                  {name}
                </span>
              </Reveal>
            ))}
          </div>

          <FlowRibbon />
        </div>
      </section>

      {/* 产品截图 */}
      <section className="relative pb-16 sm:pb-24 px-4 border-t border-slate-200/80 dark:border-white/[0.06]">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <h2 className="font-display text-center text-xl sm:text-2xl font-bold text-slate-900 dark:text-zinc-50 mb-2">
              真实 App 界面
            </h2>
          </Reveal>
          <Reveal delayMs={80}>
            <p className="text-center text-sm text-slate-500 dark:text-zinc-500 mb-10 max-w-lg mx-auto">
              浅色界面、卡片式布局与底部导航，与你在手机上的体验一致。
            </p>
          </Reveal>
          <Reveal delayMs={120}>
            <div id="app-preview" className="scroll-mt-28 flex justify-center">
              <AppScreenshotCarousel />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 产品亮点 1 */}
      <section id="your-cloud" className="relative py-20 sm:py-28 px-4 border-t border-slate-200/80 dark:border-white/[0.06] scroll-mt-24">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <Reveal>
          <div>
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-emerald-100 border border-emerald-200/80 text-emerald-700 mb-6 dark:bg-emerald-500/15 dark:border-emerald-500/25 dark:text-emerald-400">
              <Database className="w-6 h-6" />
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight dark:text-zinc-50">
              你的云，你的照片
            </h2>
            <p className="mt-4 text-slate-600 leading-relaxed dark:text-zinc-500">
              数据落在您自己配置的对象存储中，我们不托管、不代存原图。支持阿里云 OSS、腾讯云 COS、七牛、MinIO、AWS S3 等，接入现有存储即可使用，无需把照片迁到第三方图床。
            </p>
            <Link
              to="/tutorial"
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-sky-700 hover:text-sky-800 dark:text-emerald-400 dark:hover:text-emerald-300 transition-colors"
            >
              如何配置存储
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
          </Reveal>
          <Reveal delayMs={140}>
          <div className="relative rounded-2xl border border-slate-200 bg-white p-8 shadow-sm dark:border-white/[0.08] dark:bg-white/[0.02] overflow-hidden transition-shadow duration-500 hover:shadow-xl hover:shadow-sky-500/10 dark:hover:shadow-emerald-900/30">
            <div className="flex flex-wrap gap-3">
              {STORAGE_LOGO_NAMES.map((name) => (
                <span
                  key={name}
                  className="px-4 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-600 dark:bg-white/[0.05] dark:border-white/[0.08] dark:text-zinc-400"
                >
                  {name}
                </span>
              ))}
            </div>
            <div className="mt-6 flex gap-2">
              <Cloud className="w-10 h-10 text-emerald-500/70 dark:text-emerald-500/40" />
              <span className="text-slate-600 text-sm self-center dark:text-zinc-500">Bucket · 密钥由您持有</span>
            </div>
          </div>
          </Reveal>
        </div>
      </section>

      {/* 产品亮点 2 */}
      <section id="backup-sync" className="relative py-20 sm:py-28 px-4 border-t border-slate-200/80 dark:border-white/[0.06] scroll-mt-24">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <Reveal className="order-2 lg:order-1 flex justify-center" delayMs={100}>
            <div className="relative rounded-2xl border border-slate-200 bg-slate-50/80 p-4 shadow-inner dark:border-white/[0.08] dark:bg-white/[0.02] overflow-hidden max-w-[300px] transition-transform duration-500 hover:scale-[1.02]">
              <img
                src="/ios_room.png"
                alt=""
                className="rounded-xl w-full h-auto opacity-95 dark:opacity-90"
                loading="lazy"
              />
              <p className="text-center text-xs text-slate-500 dark:text-zinc-500 mt-3">存储空间与配置一目了然</p>
            </div>
          </Reveal>
          <Reveal className="order-1 lg:order-2" delayMs={40}>
          <div>
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-cyan-100 border border-cyan-200/80 text-cyan-700 mb-6 dark:bg-cyan-500/15 dark:border-cyan-500/25 dark:text-cyan-400">
              <RefreshCw className="w-6 h-6" />
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight dark:text-zinc-50">
              备份与同步，省心又省流
            </h2>
            <p className="mt-4 text-slate-600 leading-relaxed dark:text-zinc-500">
              增量备份，只上传新增与变更；缩略图与原图按需加载，在弱网与流量套餐之间取得平衡。多台设备登录同一账号，相册与标签自动同步，打开 App 即是最新状态。
            </p>
            <a
              href="#organize"
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-sky-700 hover:text-sky-800 dark:text-cyan-400 dark:hover:text-cyan-300 transition-colors"
            >
              了解相册与标签
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
          </Reveal>
        </div>
      </section>

      {/* 产品亮点 3 */}
      <section id="organize" className="relative py-20 sm:py-28 px-4 border-t border-slate-200/80 dark:border-white/[0.06] scroll-mt-24">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <Reveal>
          <div>
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-teal-100 border border-teal-200/80 text-teal-800 mb-6 dark:bg-teal-500/15 dark:border-teal-500/25 dark:text-teal-400">
              <Search className="w-6 h-6" />
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight dark:text-zinc-50">
              整理与查找，随手可达
            </h2>
            <p className="mt-4 text-slate-600 leading-relaxed dark:text-zinc-500">
              自定义相册、为照片打标签、全文搜索，让海量照片在指尖可触达。按时间、相册或标签筛选，快速定位任意一张照片，而不是沉在文件夹深处。
            </p>
          </div>
          </Reveal>
          <Reveal className="flex justify-center lg:justify-end" delayMs={120}>
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-white/[0.08] dark:bg-white/[0.02] max-w-[300px] w-full transition-transform duration-500 hover:scale-[1.02]">
              <img
                src="/ios_setting.png"
                alt=""
                className="rounded-xl w-full h-auto"
                loading="lazy"
              />
              <ul className="mt-4 space-y-3 text-sm text-slate-600 dark:text-zinc-500 px-1">
                {['相册归类', '标签与搜索', '主题与账户设置'].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-teal-500 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 安全 */}
      <section id="security" className="relative py-20 sm:py-28 px-4 border-t border-slate-200/80 dark:border-white/[0.06] scroll-mt-24">
        <div className="max-w-6xl mx-auto">
          <Reveal className="text-center mb-14">
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight dark:text-zinc-50">
              安全从不退居其次
            </h2>
            <p className="mt-4 text-slate-600 max-w-xl mx-auto dark:text-zinc-500">
              从传输到存储，您的照片与访问凭证由您和您选择的云厂商掌控；我们不出售您的数据。
            </p>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Shield, title: '传输加密', desc: '全程 HTTPS，防止窃听与篡改。' },
              { icon: Database, title: '数据在您名下', desc: '原图与元数据存于您配置的存储桶，我们不经手。' },
              { icon: Mountain, title: '我们不出售数据', desc: '不将相册内容用于广告或对外展示。' },
            ].map((item, i) => (
              <Reveal key={item.title} delayMs={i * 90}>
              <div
                className="p-6 rounded-2xl border border-slate-200 bg-white shadow-sm hover:border-sky-200/80 hover:-translate-y-1 hover:shadow-lg transition-all duration-300 dark:border-white/[0.08] dark:bg-white/[0.02] dark:hover:border-emerald-500/20 dark:shadow-none"
              >
                <item.icon className="w-8 h-8 text-sky-600 dark:text-emerald-400/80 mb-4" />
                <h3 className="font-display font-semibold text-slate-900 dark:text-zinc-100">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-zinc-500">{item.desc}</p>
              </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 隐私 */}
      <section id="trust" className="relative py-16 px-4 border-t border-slate-200/80 dark:border-white/[0.06]">
        <Reveal className="max-w-3xl mx-auto text-center">
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-zinc-50">隐私与产品边界</h2>
          <p className="mt-4 text-sm text-slate-600 leading-relaxed dark:text-zinc-500">
            本页为 CloudPhoto 移动应用官方介绍，不提供登录或个人数据查看。相册在 App 内与您自有的云存储中管理；我们暂不向用户提供网页版个人相册。为改进产品，我们可能处理与 App 使用相关的技术数据（如页面、点击、流量等聚合信息），与您的照片内容相区分。
          </p>
        </Reveal>
      </section>

      {/* CTA */}
      <section className="relative py-20 px-4">
        <Reveal className="max-w-3xl mx-auto text-center rounded-3xl border border-slate-200 bg-white shadow-sm px-8 py-14 sm:py-16 dark:border-white/10 dark:bg-white/[0.03] dark:shadow-none">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-zinc-50">准备好就开始</h2>
          <p className="mt-4 text-slate-600 text-sm sm:text-base max-w-md mx-auto dark:text-zinc-500">
            按使用指南在 App 内完成一次存储配置，即可开始备份与同步。
          </p>
          <Link
            to="/tutorial"
            className="mt-8 inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-sm font-semibold bg-sky-600 text-white hover:bg-sky-700 dark:text-[#030712] dark:bg-zinc-100 dark:hover:bg-white"
          >
            打开使用指南
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </Reveal>
      </section>

      {/* 页脚 */}
      <footer className="relative py-14 px-4 border-t border-slate-200/80 dark:border-white/[0.06]">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap sm:justify-between gap-8 sm:gap-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Mountain className="w-5 h-5 text-slate-400 dark:text-zinc-500" strokeWidth={1.5} />
                <span className="font-display font-semibold text-slate-800 dark:text-zinc-300">CloudPhoto</span>
              </div>
              <p className="text-xs text-slate-500 max-w-[200px] dark:text-zinc-600">移动端云相册，照片存于您自己的云。</p>
            </div>
            <div>
              <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3 dark:text-zinc-500">产品</h3>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-zinc-500">
                <li>
                  <a href="#app-preview" className="hover:text-sky-700 dark:hover:text-zinc-300 transition-colors">
                    产品界面
                  </a>
                </li>
                <li>
                  <a href="#your-cloud" className="hover:text-sky-700 dark:hover:text-zinc-300 transition-colors">
                    你的云
                  </a>
                </li>
                <li>
                  <a href="#backup-sync" className="hover:text-sky-700 dark:hover:text-zinc-300 transition-colors">
                    备份与同步
                  </a>
                </li>
                <li>
                  <a href="#organize" className="hover:text-sky-700 dark:hover:text-zinc-300 transition-colors">
                    整理与查找
                  </a>
                </li>
                <li>
                  <a href="#security" className="hover:text-sky-700 dark:hover:text-zinc-300 transition-colors">
                    安全
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3 dark:text-zinc-500">支持</h3>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-zinc-500">
                <li>
                  <Link to="/tutorial" className="hover:text-sky-700 dark:hover:text-zinc-300 transition-colors">
                    使用指南
                  </Link>
                </li>
                <li>
                  <a href="#trust" className="hover:text-sky-700 dark:hover:text-zinc-300 transition-colors">
                    隐私与边界
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-slate-200/80 dark:border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-zinc-600">
            <p>© {new Date().getFullYear()} CloudPhoto</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
