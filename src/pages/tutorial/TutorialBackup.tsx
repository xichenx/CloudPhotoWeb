import { Image, CheckCircle2 } from 'lucide-react';

const tips = [
  '首次备份可能较久，建议在 WiFi 下进行。',
  '之后为增量同步，仅上传新增或变更的照片，节省流量与时间。',
  '可在设置中选择「仅 WiFi 备份」或「WiFi + 移动网络」以控制流量。',
];

export default function TutorialBackup() {
  return (
    <div className="animate-fade-in">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center">
          <Image className="w-6 h-6 text-emerald-600" />
        </div>
        <div>
          <h1 className="text-xl font-display font-bold text-slate-900">备份与同步</h1>
          <p className="text-slate-600 text-sm">自动备份相册，多端实时同步</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm mb-6">
        <h2 className="font-display font-semibold text-slate-900 mb-3">如何开启备份</h2>
        <p className="text-slate-700 text-sm leading-relaxed mb-4">
          完成云存储配置并激活后，在「相册」或「设置」中开启「自动备份」。App 会将本地相册中的照片上传至您配置的存储桶，并生成缩略图以加速浏览。
        </p>
        <ul className="space-y-2">
          {tips.map((t, i) => (
            <li key={i} className="flex gap-2 text-sm text-slate-600">
              <span className="text-emerald-500">•</span>
              {t}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex items-start gap-3 p-4 rounded-xl bg-emerald-50 border border-emerald-100">
        <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
        <div className="text-sm text-emerald-800">
          <p className="font-medium">流量说明</p>
          <p className="text-emerald-700 mt-1">
            上传与下载流量会按 WiFi / 移动网络分别记录；您可在 App 内相关设置或用量提示中了解本机侧概况（具体以当前版本为准），便于控制移动网络下的用量。
          </p>
        </div>
      </div>
    </div>
  );
}
