# DEPLOY.md — 英文绘本应用 Render 部署记录与指南

生成时间：2026-08-01

## 1. 当前状态（尽力尝试后的结论）

| 路径 | 结果 |
| --- | --- |
| 路径 1：GitHub + Render Blueprint | 未能自动完成：本机未安装 `gh` CLI，且没有任何可用的 GitHub 凭据（`GH_TOKEN`/`GITHUB_TOKEN` 未设置，Git Credential Manager 中也没有已保存的凭据），无法自动创建/推送 GitHub 仓库 |
| 路径 2：Render API | 未能自动完成：环境变量 `RENDER_API_KEY` 未设置，无法调用 Render REST API |
| 路径 3：备选方案 | 已完成：`render.yaml` 已按 Render 官方 JSON Schema 修正并校验通过；项目已 git 初始化并完成首次提交；本指南提供剩余步骤 |

因此"自动部署到线上"这一步需要你提供 GitHub 凭据（或手动在浏览器里完成连接）。按下面的指南操作即可，预计 5 分钟内完成。

## 2. 三步部署（推荐：GitHub + Render Blueprint）

### 第 1 步：把项目推到 GitHub

本机已初始化 git 仓库并完成首次提交（分支 `main`），你只需要创建远程仓库并推送。

方式 A（浏览器操作，无需安装任何东西）：

1. 打开 https://github.com/new
2. Repository name 填 `yoyo-english-book`，Public 或 Private 均可
3. 点 **Create repository**
4. 回到本项目目录执行：

```bash
git remote add origin https://github.com/<你的GitHub用户名>/yoyo-english-book.git
git branch -M main
git push -u origin main
```

方式 B（安装 GitHub CLI 后，一条命令完成创建+推送）：

```bash
winget install --id GitHub.cli
gh auth login
gh repo create yoyo-english-book --public --source . --remote origin --push
```

### 第 2 步：用 Blueprint 连接 Render

打开下面的链接（需要登录 Render 账号）：

**https://dashboard.render.com/select-repo?type=blueprint**

选择刚才的 `yoyo-english-book` 仓库。Render 会自动读取仓库根目录的 `render.yaml`。

### 第 3 步：确认部署

- Blueprint 页面会显示即将创建的服务 `yoyo-english-book`（Static Site：无构建命令，发布目录 `./`）
- 点 **Apply** / 确认后，Render 自动开始首次部署
- 部署完成后线上地址为：**https://yoyo-english-book.onrender.com**

> 免费静态站点没有冷启动/休眠问题，也不需要绑定信用卡。`render.yaml` 里没有任何付费实例配置。

## 3. 备选：手动创建 Static Site（不依赖 Blueprint）

1. 登录 https://dashboard.render.com → **New** → **Static Site**
2. 连接 GitHub，选择 `yoyo-english-book` 仓库
3. Branch: `main`；Build Command 留空；Publish Directory 填 `.`
4. 点 **Create Static Site**，等待部署完成
5. 如需 SPA 回退（任意路径都返回 index.html）：Settings → **Redirects/Rewrites** → 添加 Rewrite 规则：Source `/*` → Destination `/index.html`（`render.yaml` 已内置该规则，手动创建时需要自己添加）

## 4. 备选：Render API 自动化

如果之后想用 API 完成创建/上传/同步：

1. 在 Render Dashboard → Account Settings → API Keys 创建 API key
2. 把 key 设为环境变量 `RENDER_API_KEY`（本次检查时未设置，所以无法走 API）
3. 用 Render REST API（https://api.render.com/v1）创建 Static Site 或同步 Blueprint；`render.yaml` 可先用 Validate Blueprint 接口做校验

## 5. render.yaml 说明（已修正）

```yaml
services:
  - type: web
    name: yoyo-english-book
    runtime: static
    staticPublishPath: ./
    routes:
      - type: rewrite
        source: /*
        destination: /index.html
```

- `runtime: static`：Render 官方当前推荐写法。原来的 `env: static` 已被弃用，按官方 JSON Schema 校验已不通过
- `staticPublishPath: ./`：直接发布仓库根目录（`index.html` 零依赖、自包含，无需构建，所以不写 `buildCommand`）
- `routes`：Rewrite 规则，访问任意路径都回退到 `index.html`，兼容 SPA 直达链接
- 已用官方 Schema（https://render.com/schema/render.yaml.json）校验通过

## 6. 项目文件说明

- `index.html` — 主应用，全部 CSS/JS 内嵌，无外部依赖
- `render.yaml` — Render 部署配置（本指南的主体）
- `wrangler.jsonc` / `scripts/` / `src/` — Cloudflare Worker 部署相关，不影响 Render
- `.gitignore` — 排除 `.wrangler/`、`node_modules/` 等本地缓存
- 本地 git 仓库已初始化，首次提交包含以上所有项目文件
