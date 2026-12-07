# FurCraft 官方网站

> 在方块世界中，与毛毛共绘未来。

FurCraft 是一个始于 2024 年 11 月 9 日的公益 Minecraft 生存服务器，支持 **LittleSkin** 与 **正版鉴权**。本仓库为 FurCraft 全新重写的静态官方网站源码，为服务器后续重开筹备而建。

## 页面与特性

- **首页（`/`）**：服务器简介、核心特色、重开筹备清单、入服三步指引与免责声明。
- **问答与公约（`/faq`）**：折叠式常见问题解答与社区基本游玩准则。
- **鸣谢（`/thanks`）**：倾斜流动名字墙（炫彩 / 鎏金 / 铂银 / 普通四档致谢）与完整分组名单，支持 `?deg=`、`?alt=0`、`?static=1` 调试参数。
- **友情链接（`/links`）**：友好社区站点展示与友链交换指引。
- **赞助（`/donate`）**：筹备期暂不开放收款通道，保留给玩家的致谢信件。
- **入群前验证弹窗**：全站所有 QQ 群入口统一拦截提示入群规范与验证问题。
- **四季限定氛围特效**：按月份自动切换春季落樱、夏季萤火、秋季飘叶、冬季初雪，导航栏支持一键开关，支持 `?season=spring|summer|autumn|winter` 预览。
- **浅色 / 深色主题 & 彩蛋**：暖纸质感浅色与暖炭黑深色双主题，连续点击左上角 Logo 3 次可触发 Dinnerbone 倒立文字彩蛋。

## 技术栈

- **React 19** + **TypeScript**
- **Vite 6**
- **Tailwind CSS v4**
- **React Router v7**
- **Framer Motion** + **Lucide React**

## 本地开发与构建

需要 Node.js 18+ 环境：

```bash
# 安装依赖
npm install

# 启动本地开发服务器
npm run dev

# 类型检查并构建生产静态文件（输出至 dist/）
npm run build

# 本地预览生产构建产物
npm run preview
```

## 项目结构

```text
├── public/                 # 静态资源（Logo 等）
├── src/
│   ├── components/         # 导航栏、页脚、季节特效、返回顶部
│   ├── context/            # 主题、季节特效、入群验证弹窗上下文
│   ├── data/site.ts        # 全站文案、筹备清单、FAQ、友链与鸣谢名单配置
│   ├── pages/              # Home / Faq / Thanks / Links / Donate
│   ├── App.tsx             # 路由与全局布局
│   └── index.css           # 全局样式、流光与彩蛋动画
├── index.html              # HTML 入口与社交分享 OG Meta 标签
├── LICENSE                 # MIT 开源许可证
└── README.md
```

所有站点核心文案、筹备进度、问答、友链与鸣谢名单均集中在 `src/data/site.ts`，后续开服更新只需修改该文件即可。

## 致谢

- 鸣谢页面流动名字墙视觉灵感参考自 [lonely-land/friends-page-idea](https://github.com/lonely-land/friends-page-idea)。

## 声明

“Minecraft” 以及 “我的世界” 为 Mojang AB 的注册商标。“FurCraft” 和本网站与 Mojang 或 Microsoft 没有任何从属关系。“FurCraft” 是一个独立的社区公益服务器，非 Minecraft 官方服务器。

## 开源许可

本项目基于 [MIT License](./LICENSE) 开源。

Copyright © 2023 – 2026 [FurCraft](https://furcraft.top). All rights reserved.
