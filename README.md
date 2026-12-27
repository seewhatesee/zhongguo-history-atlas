# 中国历史认知图谱 · Zhongguo History Atlas
v0.1 | React + TypeScript + Vite + Leaflet

## 本地研究版（Mac）
解压项目到独立目录。在终端进入目录（存在 package.json 的位置），使用 Node.js 20+：
```sh
npm ci
npm run dev
```
浏览器打开 http://localhost:5173/ 。修改资料后自动刷新。退出按 Ctrl+C。
生产版检查：`npm run check && npm run build && npm run check && npm run preview`，访问 http://localhost:4173/ 。

## 内容结构
- src/data/periods.json：分期索引，允许真实历史时期交叉；不代表唯一正统序列。
- src/data/events.json：公开候选记录（来源已核），经人工审核才进入此文件。
- src/data/drafts.local.json：未核研究草稿，只在 dev 模式读取；Git 自动忽略。
- RESEARCH_LOG.local.md：私人研究日志；Git 自动忽略。
- public/geo：Natural Earth 1:50m 公共领域现今海岸线与河流（简化）；不含现代政区或虚构古代疆界。
- CHANGELOG.md：公开功能与内容更新。
- .github/workflows/pages.yml：仅 main 手动 workflow_dispatch 可发布，普通 push 不会部署。

## 版本仓库
本地首次初始化（本交付包不带远程凭据）：
```sh
git init -b main
git add .
git commit -m "Initial reviewed atlas"
git branch develop
git switch develop
```
推荐两个仓库：私有研究仓库（main/develop 两分支），公开仓库（仅审核后干净快照）；私人笔记与未核内容始终不提交。不要把含未审核历史记录的 Git 历史推到公开仓库，即使没有部署。
可选：如果仅使用公开仓库，也只推送已核代码和资料，把 develop 保留本地，不推送草稿。

## 每次研究与每5次审核（暂定）
1. 在 develop 分支录入草稿，核对原文、版本、作者、编纂背景、地名及时间。
2. 通过研究日志保留矛盾、推论和待核事项。
3. 来源明确且审核通过的条目，移入 events.json 并更新 CHANGELOG。
4. `npm run check`、`npm run build`、`npm run check`，本地预览。
5. 由用户确认公开范围后合并到 main，并从干净快照同步到公开仓库。GitHub Pages Settings > Build and deployment > Source > GitHub Actions，Actions 手动运行 Publish reviewed atlas（main）。检查 deployment URL 显示 succeeded，再对外发链接。不要开启自动 push 发布。
6. 公开发布时复核链接、历史地图准确性与资料许可；来源已核不等于完全客观或所有推论均已证实。

地图当前仅为历史地理研究载体：现代物理底图，无真实历史疆界，坐标为近似区域定位。分期起止为粗略学习索引；早期年表和朝代交叉需进一步研究。

## 仓库地址
https://github.com/seewhatesee/zhongguo-history-atlas

> 重要：公开仓库仅提交本公开候选包；用户确认后手动触发 GitHub Pages 工作流。
