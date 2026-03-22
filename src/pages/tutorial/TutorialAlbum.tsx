import { Settings, CheckCircle2 } from 'lucide-react';

export default function TutorialAlbum() {
  return (
    <div className="animate-fade-in">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-xl bg-violet-100 flex items-center justify-center">
          <Settings className="w-6 h-6 text-violet-600" />
        </div>
        <div>
          <h1 className="text-xl font-display font-bold text-slate-900">相册与标签</h1>
          <p className="text-slate-600 text-sm">整理照片、打标签、快速搜索</p>
        </div>
      </div>

      <div className="space-y-5">
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <h2 className="font-display font-semibold text-slate-900 mb-2">相册</h2>
          <p className="text-slate-700 text-sm leading-relaxed">
            可创建多个相册，将照片按主题或时间归类。支持将已有照片批量移入相册，或在上传时选择目标相册。
          </p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <h2 className="font-display font-semibold text-slate-900 mb-2">标签</h2>
          <p className="text-slate-700 text-sm leading-relaxed">
            为照片添加标签（如人物、地点、活动），支持批量添加与编辑。标签可用于筛选与全文搜索，快速找到目标照片。
          </p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <h2 className="font-display font-semibold text-slate-900 mb-2">搜索</h2>
          <p className="text-slate-700 text-sm leading-relaxed">
            在搜索框中输入关键词，可按标签、文件名或元数据检索照片，支持按时间、相册等条件筛选结果。
          </p>
        </div>
      </div>

      <div className="flex items-start gap-3 p-4 rounded-xl bg-violet-50 border border-violet-100 mt-6">
        <CheckCircle2 className="w-5 h-5 text-violet-600 shrink-0 mt-0.5" />
        <div className="text-sm text-violet-800">
          <p className="font-medium">统计与最近</p>
          <p className="text-violet-700 mt-1">
            相册列表与照片列表均支持统计信息（如数量、总大小）；「最近」可快速查看最近上传或修改的照片。
          </p>
        </div>
      </div>
    </div>
  );
}
