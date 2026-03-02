# 2048 Game

[![CI](https://github.com/your-username/2048-game/actions/workflows/ci.yml/badge.svg)](https://github.com/your-username/2048-game/actions/workflows/ci.yml)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Vue 3](https://img.shields.io/badge/Vue-3.x-42b883)](https://vuejs.org/)
[![Vite](https://img.shields.io/badge/Vite-7.x-646cff)](https://vitejs.dev/)

一款使用 Vue 3 和 Vite 构建的经典 2048 益智游戏。

![2048 Game Demo](./public/og-image.png)

## 📖 项目介绍

**2048** 是一款风靡全球的单人益智游戏，由 Gabriele Cirulli 于 2014 年创建。游戏目标是在网格上滑动数字方块，通过合并相同数字来创造出 **2048** 方块。

本项目采用现代化的前端技术栈构建，具有以下特点：

- 🎯 **简洁优雅的游戏界面** - 响应式设计，支持桌面端和移动端
- ⚡ **极速开发体验** - 基于 Vite 的热模块替换（HMR），开发即享丝滑体验
- 🧩 **组件化架构** - 使用 Vue 3 Composition API，代码清晰易维护
- 📱 **跨平台支持** - 键盘操作与触摸手势完美适配
- 🧪 **完善的测试覆盖** - 内置单元测试，确保游戏逻辑稳定可靠
- 🎨 **现代化 UI** - 流畅的动画效果与舒适的视觉体验

无论是想体验经典游戏，还是学习 Vue 3 和 Vite 的最佳实践，这个项目都是理想的起点！

## 🎮 游戏说明

### 游戏规则

- 使用 **方向键** 或 **滑动屏幕** 移动所有方块
- 当两个相同数字的方块碰撞时，它们会合并成一个新方块
- 每次移动后，会在空白位置随机生成一个新方块（2 或 4）
- 目标是合并出 **2048** 方块
- 当无法移动时，游戏结束

### 操作方式

| 平台 | 操作 |
|------|------|
| 桌面端 | 方向键 ↑ ↓ ← → 或 W A S D |
| 移动端 | 滑动手势 |

## 🚀 快速开始

### 在线演示

[🎮 点击这里开始游戏](https://your-username.github.io/2048-game/)

### 本地运行

#### 前置要求

- Node.js >= 20.19.0
- npm >= 10.x

#### 安装步骤

```bash
# 克隆仓库
git clone https://github.com/your-username/2048-game.git
cd 2048-game

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

访问 `http://localhost:5173` 开始游戏。

## 🛠️ 开发

### 可用命令

```bash
# 开发模式
npm run dev

# 构建生产版本
npm run build

# 预览生产构建
npm run preview

# 代码检查
npm run lint
npm run lint:check

# 代码格式化
npm run format
npm run format:check

# 运行测试
npm run test
npm run test:ui        # 带 UI 的测试
npm run test:coverage  # 生成测试覆盖率报告
```

## 📦 技术栈

- **[Vue 3](https://vuejs.org/)** - 渐进式 JavaScript 框架
- **[Vite](https://vitejs.dev/)** - 下一代前端构建工具
- **[TypeScript](https://www.typescriptlang.org/)** - JavaScript 的超集
- **[Vitest](https://vitest.dev/)** - 下一代测试框架
- **[ESLint](https://eslint.org/)** - 代码质量检查
- **[Prettier](https://prettier.io/)** - 代码格式化

## 📁 项目结构

```
2048-game/
├── src/
│   ├── components/      # Vue 组件
│   ├── composables/     # 组合式函数
│   ├── types/           # TypeScript 类型定义
│   ├── utils/           # 工具函数
│   ├── App.vue          # 根组件
│   └── main.ts          # 入口文件
├── public/              # 静态资源
├── tests/               # 测试文件
├── .github/             # GitHub 配置
├── index.html           # HTML 模板
├── package.json         # 项目配置
├── tsconfig.json        # TypeScript 配置
└── vite.config.ts       # Vite 配置
```

## 🤝 贡献

我们欢迎各种形式的贡献！请参阅 [贡献指南](CONTRIBUTING.md) 了解如何参与开发。

### 主要贡献者

- [Your Name](https://github.com/your-username)

## 📄 许可证

本项目采用 [MIT 许可证](LICENSE)。

## 🔗 相关链接

- [GitHub 仓库](https://github.com/your-username/2048-game)
- [问题反馈](https://github.com/your-username/2048-game/issues)
- [变更日志](CHANGELOG.md)
- [行为准则](CODE_OF_CONDUCT.md)

## 🙏 致谢

感谢所有为本项目做出贡献的开发者！

---

<p align="center">Made with ❤️ using Vue 3 & Vite</p>
