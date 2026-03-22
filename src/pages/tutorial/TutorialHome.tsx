import { Link } from 'react-router-dom';
import { ChevronRight, Cloud, Image, Settings, Shield } from 'lucide-react';
import { useTutorialAppClient } from '../../context/TutorialAppContext';

const steps = [
  {
    to: '/tutorial/connect',
    icon: Cloud,
    title: '连接云存储',
    desc: '配置阿里云 OSS、腾讯云 COS、七牛、MinIO 或 S3，数据存到您自己的存储。',
  },
  {
    to: '/tutorial/backup',
    icon: Image,
    title: '备份与同步',
    desc: '开启自动备份，相册增量同步，多设备保持一致。',
  },
  {
    to: '/tutorial/album',
    icon: Settings,
    title: '相册与标签',
    desc: '创建相册、添加标签、搜索照片，快速整理与查找。',
  },
];

export default function TutorialHome() {
  const isAppClient = useTutorialAppClient();

  return (
    <div className="animate-fade-in">
      <div className={`text-center ${isAppClient ? 'mb-8' : 'mb-10'}`}>
        <div
          className={`rounded-2xl bg-sky-100 flex items-center justify-center mx-auto mb-4 ${
            isAppClient ? 'w-14 h-14' : 'w-16 h-16'
          }`}
        >
          <Shield className={`text-sky-600 ${isAppClient ? 'w-7 h-7' : 'w-8 h-8'}`} />
        </div>
        <h1 className={`font-display font-bold text-slate-900 ${isAppClient ? 'text-xl' : 'text-2xl'}`}>
          {isAppClient ? '快速上手' : 'CloudPhoto 使用教程'}
        </h1>
        <p className="text-slate-600 mt-2 max-w-md mx-auto text-[15px] leading-relaxed">
          {isAppClient
            ? '按步骤完成云存储与备份设置，照片将安全同步到您自己的存储。'
            : '按以下步骤完成云存储配置与备份，即可在 App 内安全备份与同步照片。'}
        </p>
      </div>

      <div className={isAppClient ? 'space-y-2.5' : 'space-y-3'}>
        {steps.map(({ to, icon: Icon, title, desc }) => (
          <Link
            key={to}
            to={to}
            className={`flex items-start gap-4 rounded-xl bg-white border border-slate-200 shadow-sm hover:border-sky-200 hover:shadow-md transition-all group touch-manipulation ${
              isAppClient ? 'p-3.5' : 'p-4'
            }`}
          >
            <div
              className={`rounded-xl bg-sky-50 flex items-center justify-center shrink-0 group-hover:bg-sky-100 transition-colors ${
                isAppClient ? 'w-11 h-11' : 'w-12 h-12'
              }`}
            >
              <Icon className={`text-sky-600 ${isAppClient ? 'w-5 h-5' : 'w-6 h-6'}`} />
            </div>
            <div className="flex-1 min-w-0">
              <h2
                className={`font-display font-semibold text-slate-900 group-hover:text-sky-700 transition-colors ${
                  isAppClient ? 'text-[15px]' : ''
                }`}
              >
                {title}
              </h2>
              <p className={`text-slate-600 mt-0.5 ${isAppClient ? 'text-[13px] leading-snug' : 'text-sm'}`}>{desc}</p>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-sky-500 shrink-0 mt-1" />
          </Link>
        ))}
      </div>

      {!isAppClient && (
        <p className="text-slate-500 text-sm mt-8 text-center">
          本教程可在 App 内通过 WebView 打开，便于用户随时查阅。
        </p>
      )}
    </div>
  );
}
