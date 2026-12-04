# Junyu Zhou · 个人作品集

周珺瑜的个人网站源码，包含实习经历、项目、研究、生活记录，以及基于公开作品集资料回答问题的访客 AI 助手。

网站地址：[junyuzhou.cn](https://junyuzhou.cn/)。网站部署在阿里云；这个仓库用于保存源码，上传仓库不会自动部署或恢复服务器。

本版本包含已部署的邮箱按钮遮挡修复、复制邮箱兼容处理和中英文内容。

## 项目结构

| 目录 | 内容 |
| --- | --- |
| `app/` | 页面、交互、样式与中英文文案 |
| `public/` | 图片、视频、游戏和项目预览 |
| `components/`、`hooks/`、`lib/` | 共用组件和工具 |
| `assistant/` | Python 聊天服务、公开知识资料与测试 |
| `deploy/` | Nginx、systemd、环境变量模板和部署说明 |

前端使用 React、TypeScript、Vinext/Vite 与 Tailwind CSS，构建为静态网页。AI 助手使用 Python 标准库，通过服务端调用阿里云百炼的兼容接口。

受当前上传途径限制，以下五个资源文件暂未纳入这个公开仓库，原始文件均保留在所有者本地：

- `public/documents/resume.pdf`：产品简历。
- `public/documents/academic-resume.pdf`：设计与学术简历。
- `public/games/cf.html`：穿越火线看图猜词游戏。
- `public/videos/tencent-combat.mp4`：血月幸存者演示录屏。
- `public/videos/tencent-forest.mp4`：绘本节奏演示录屏。

全新克隆后，须由所有者另行补齐这五个文件，再构建和部署。页面中的入口已保留；未补齐时，简历下载、猜图游戏内嵌试玩及大屏链接会返回 404，两段演示录屏也无法播放或打开。前端构建成功不会自动检查这些资源是否齐全。

## 本地开发

需要 Node.js 22.13 或更新版本、支持 v9 锁文件的 pnpm，以及 Python 3.10 或更新版本（助手服务）。

```sh
pnpm install --frozen-lockfile
pnpm dev
```

打开终端显示的本地地址。前端开发环境可以预览页面；聊天需要另行运行助手并配置同源 `/api/chat` 转发。

```sh
pnpm exec tsc --noEmit
pnpm build
python3 -m unittest discover -s assistant -p 'test_*.py'
```

静态网页输出到 `dist/client/`，包括首页和四个实习详情页。Nginx 的 `try_files $uri $uri.html $uri/ =404` 规则支持不带 `.html` 的页面地址。

## AI 助手配置

`assistant/knowledge.json` 只包含用于回答访客问题的公开资料。模型密钥保存在服务器上的 `/etc/junyu-assistant.env`；仓库只保留空密钥模板 `deploy/assistant.env.example`。

| 变量 | 用途 |
| --- | --- |
| `DASHSCOPE_API_KEY` | 百炼 API Key，仅在服务器填写 |
| `DASHSCOPE_BASE_URL` | 与密钥所属工作空间、地域匹配的兼容接口，地址以 `/v1` 结尾 |
| `DASHSCOPE_MODEL` | 模型名，默认 `qwen-plus` |
| `CHAT_ALLOWED_ORIGINS` | 允许调用助手的网站来源 |
| `CHAT_DAILY_LIMIT` | 每日请求数量上限，默认 100 |
| `CHAT_RATE_PER_MINUTE` | 每个访客 IP 的每分钟请求上限，默认 6 |
| `CHAT_STATE_DIR` | 请求计数数据库目录 |

接口地址、模型及密钥须可相互匹配；如控制台提供工作空间专属 API Host，应使用该地址。请求数量限制不等于费用上限。服务只监听 `127.0.0.1:8787`，由 Nginx 转发 `/api/chat`。

## 部署与后续更新

完整步骤见 [部署说明](deploy/部署说明.txt)。构建后的网页放到 `/opt/junyu-portfolio/website`，助手程序单独放到 `/opt/junyu-portfolio/assistant`。

已有 HTTPS 的服务器更新时保留 Certbot 修改后的 Nginx 配置、`/etc/junyu-assistant.env` 与 `/var/lib/junyu-assistant`。仓库里的 `deploy/nginx.conf` 是首次部署模板。

仓库不包含 API Key、证书私钥、服务器运行数据、依赖安装目录或构建缓存。图片、视频、简历和项目资料属于本作品集内容；仓库未授予额外的转载或再分发许可。第三方素材及软件标识的原许可保留在对应资源目录。
