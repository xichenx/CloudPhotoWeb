# CloudPhoto Web 前端

本仓库前端包含三类页面，**角色与数据边界不同**，请勿混用：

## 产品定位

| 模块 | 路径 | 受众 | 说明 |
|------|------|------|------|
| **App 宣传页** | `/` | 公众 / 潜在用户 | CloudPhoto **移动应用**的官方介绍与边界说明；**不暴露**运营侧控制台入口。 |
| **运营数据看板** | `/admin` | **仅产品方 / 运维** | 查看客户端上报的 **App 使用与行为类技术数据**（如埋点事件、流量汇总等），用于改进产品与稳定性；**不对用户相册、照片内容做隐私向数据分析**。宜单独域名或内网部署。 |
| **使用教程** | `/tutorial` | App 用户（可内嵌 WebView） | 连接云存储、备份与相册等操作说明。 |

**当前阶段**：不向终端用户提供「在本网站查看个人相册 / 个人数据」的前端；个人内容在 **App** 与用户 **自有对象存储** 中管理。

## 技术栈

- **React 18** + **TypeScript** + **Vite 5**
- **Tailwind CSS**：样式与响应式
- **React Router 6**：路由
- **Recharts**：运营看板图表
- **Lucide React**：图标
- **Syne + DM Sans + JetBrains Mono**（Google Fonts）：官网与全站字体

## 开发

```bash
cd cloudphoto-web
npm install
npm run dev
```

浏览器打开 http://localhost:3000。  
开发时若需请求后端 API，请先启动 CloudPhotoAPI（默认 8080），Vite 已配置 `/api` 代理到 `http://localhost:8080`。

## 官网动效

- **滚动进度条**：顶栏下方渐变条随页面阅读进度延伸，体现「流程感」。
- **滚动入场（Reveal）**：区块进入视口时淡入 + 上浮 + 轻微去模糊；支持 `delayMs` 错落。
- **Hero**：标题渐变文字 `gradient-flow` 缓慢流动；背景光斑 `aurora` 缓慢漂移（可随系统减少动效关闭）。
- **产品截图**：手机框 `float-slow` 轻微上下浮动，两张图错开延迟。
- **使用旅程**：Hero 下方三步卡片 + 箭头脉冲，强调使用路径。
- **顶栏**：向下滚动后阴影与背景略加强，过渡约 300ms。
- **无障碍**：`prefers-reduced-motion: reduce` 时关闭 Reveal 动效与强动画；`motion-reduce` / `motion-safe` 用于部分循环动画。

## 主题（浅色 / 深色）

- 默认 **浅色**（与 App 浅色界面一致）；官网与教程顶栏有 **月亮 / 太阳** 按钮可切换 **深色**。
- 选择保存在 `localStorage`（键名 `cloudphoto-theme`），`index.html` 内联脚本用于首屏避免闪烁。

## 官网应用截图

将以下文件放在 `public/` 根目录（路径需与代码一致）：

- `ios_room.png` — 存储空间等界面
- `ios_setting.png` — 「我的」设置界面

## 构建

```bash
npm run build
```

产物在 `dist/`。**建议**：宣传页与教程可部署在公网域名；`/admin` 与 API 使用**独立子域或内网**，与官网静态资源隔离，降低被探测风险。

## 路由说明

| 路径 | 说明 |
|------|------|
| `/` | App 官方介绍页（宣传） |
| `/admin` | 运营侧：App 使用数据看板（概览） |
| `/admin/events` | 事件 / 埋点分析 |
| `/admin/traffic` | 流量统计 |
| `/tutorial` | 教程首页 |
| `/tutorial/connect` | 连接云存储 |
| `/tutorial/backup` | 备份与同步 |
| `/tutorial/album` | 相册与标签 |

## App 内嵌教程

教程模块可在 App 内通过 WebView 加载，例如：

- `https://your-domain.com/tutorial`
- `https://your-domain.com/tutorial/connect`

页面为响应式布局，移动端友好，顶部导航可横向滚动。

