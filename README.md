# 佑佑的英文绘本 · Yoyo's Picture Book

为 3 岁宝宝（佑佑）制作的英文启蒙绘本 Web 应用。纯前端、零依赖、单文件，移动端优先。

## 功能

- **7 集绘本**（一周的量）：Colors → Animals → Numbers 1-5 → My Body → Fruits → Vehicles → Good Night，按难度递进
- **每集结构**：封面页 + 3-5 个翻页（大图 + 英文单词/短句 + 中文辅助）+ "Great job! ✅" 鼓励结尾
- **互动**：点击/滑动翻页；点大图放大 + 音效；点 🔊 朗读英文单词（浏览器语音合成）；完成时弹出星星动画 + 庆祝音效
- **学习记录**（localStorage）：每天学了哪一集、完成日期；7 颗星进度条；今日打卡防重复（同一集每天只记一次）；最近 7 天学习日历
- **时长控制**：每集约 10 个页面，正常浏览 2-3 分钟

## 项目结构

```
english-picture-book/
├── index.html          # 主应用（全部 CSS/JS 内嵌，零依赖）
├── render.yaml         # Render 静态站点部署配置
├── wrangler.jsonc      # Cloudflare Worker 部署配置
├── scripts/build-worker.js  # 把 index.html 打包进 Worker 的脚本
└── README.md
```

## 本地使用

直接用浏览器打开 `index.html` 即可（无需服务器）。学习记录保存在浏览器 localStorage 中。

## 当前部署状态

- 2026-08-01 已通过 Cloudflare 临时部署上线：**https://yoyo-picture-book.rotated-food.workers.dev**
- 临时部署 60 分钟有效（约 2026-08-01 上线时刻起）；认领后可转为长期保留
- 注：`workers.dev` 域名在中国大陆网络可能无法直接访问（DNS 污染），需要代理或绑定自有域名；面向国内访问建议用方案 A（Render）或给 Cloudflare 绑定自定义域名

## 部署

### 方案 A：Render（推荐，长期免费）

1. 把本项目推送到 GitHub（完整步骤见 [DEPLOY.md](DEPLOY.md)）
2. 打开 Render Blueprint 链接：https://dashboard.render.com/select-repo?type=blueprint ，选择刚推送的仓库
3. Render 自动读取 `render.yaml`，创建名为 `yoyo-english-book` 的 Static Site（`runtime: static` + `staticPublishPath: ./`，内置 SPA rewrite 规则）
4. 部署完成后获得 `https://yoyo-english-book.onrender.com` 形式的线上 URL

也可以手动创建：**New** → **Static Site**，Build Command 留空，Publish Directory 填 `.`。

### 方案 B：Cloudflare 临时部署（无需账号，60 分钟有效）

需要 Node 18+ 和 wrangler 4.102.0+：

```bash
node scripts/build-worker.js
npx wrangler@latest deploy --temporary
```

成功后输出 live URL（`https://<worker>.<account>.workers.dev`）和 claim URL。**claim URL 60 分钟内有效**，打开即可认领账号保留部署；不认领则自动删除。

### 方案 C：Cloudflare 正式部署

```bash
npx wrangler login
node scripts/build-worker.js
npx wrangler deploy
```

## 数据说明

- localStorage key：`yoyo_picture_book_v1`
- 结构：`{ "2026-08-01": [1, 2], ... }`（日期 → 当天完成的集数列表）
- 首页底部有"重置学习记录"入口

## 验收清单

- [x] 7 集绘本，每集可翻页
- [x] 完成后写入 localStorage，进度条星星更新
- [x] 日历视图展示过去 7 天打卡
- [x] 手机竖屏体验优化（大图、大字体、大按钮）
- [x] 有可访问的线上 URL（见部署结果）
