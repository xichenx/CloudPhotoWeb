import { Cloud, CheckCircle2 } from 'lucide-react';

const providers = [
  '阿里云 OSS',
  '腾讯云 COS',
  '七牛云',
  'MinIO',
  'AWS S3',
];

const steps = [
  '打开 App，进入「设置」→「云存储配置」。',
  '选择您要使用的存储类型（如阿里云 OSS、腾讯云 COS 等）。',
  '填写 Endpoint、Bucket、AccessKey、SecretKey 等（不同厂商必填项略有不同）。',
  '保存后点击「激活」该配置，即可开始使用该存储备份照片。',
];

export default function TutorialConnect() {
  return (
    <div className="animate-fade-in">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-xl bg-sky-100 flex items-center justify-center">
          <Cloud className="w-6 h-6 text-sky-600" />
        </div>
        <div>
          <h1 className="text-xl font-display font-bold text-slate-900">连接云存储</h1>
          <p className="text-slate-600 text-sm">将 CloudPhoto 连接到您自己的对象存储</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm mb-6">
        <h2 className="font-display font-semibold text-slate-900 mb-3">支持的存储类型</h2>
        <ul className="flex flex-wrap gap-2">
          {providers.map((p) => (
            <li
              key={p}
              className="px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 text-sm font-medium"
            >
              {p}
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm mb-6">
        <h2 className="font-display font-semibold text-slate-900 mb-4">配置步骤</h2>
        <ol className="space-y-4">
          {steps.map((text, i) => (
            <li key={i} className="flex gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sky-100 text-sky-700 text-sm font-semibold">
                {i + 1}
              </span>
              <span className="text-slate-700 text-sm leading-relaxed">{text}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="flex items-start gap-3 p-4 rounded-xl bg-sky-50 border border-sky-100">
        <CheckCircle2 className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
        <div className="text-sm text-sky-800">
          <p className="font-medium">提示</p>
          <p className="text-sky-700 mt-1">
            S3/COS/七牛 需填写 Bucket、AccessKey、SecretKey；OSS 与 MinIO 还需填写 Endpoint。密钥请勿泄露给他人，建议使用只读/读写分离策略。
          </p>
        </div>
      </div>
    </div>
  );
}
