# 贡献指南

感谢你对本项目的关注！我们欢迎各种形式的贡献，包括代码、文档、问题报告和功能建议。

## 开发环境设置

### 前置要求

- Node.js >= 20.19.0
- npm >= 10.x

### 安装步骤

1. Fork 本仓库
2. Clone 你的 fork 仓库：
   ```bash
   git clone https://github.com/your-username/2048-game.git
   cd 2048-game
   ```

3. 安装依赖：
   ```bash
   npm install
   ```

4. 启动开发服务器：
   ```bash
   npm run dev
   ```

## 代码规范

本项目使用以下工具保证代码风格统一：

- **ESLint** - 代码质量检查
- **Prettier** - 代码格式化
- **TypeScript** - 类型检查

在提交代码前，请运行：

```bash
# 运行代码检查
npm run lint

# 运行格式化
npm run format

# 运行测试
npm run test
```

## 提交流程

1. 创建新分支：
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. 提交更改：
   ```bash
   git add .
   git commit -m "feat: add new feature"
   ```

3. 推送到远程：
   ```bash
   git push origin feature/your-feature-name
   ```

4. 创建 Pull Request

## Commit 信息规范

我们遵循 [Conventional Commits](https://www.conventionalcommits.org/) 规范：

- `feat:` 新功能
- `fix:` 修复 bug
- `docs:` 文档更新
- `style:` 代码格式调整
- `refactor:` 代码重构
- `test:` 测试相关
- `chore:` 构建/工具相关

示例：
```
feat: add new game mode
fix: resolve tile merge issue
docs: update README with screenshots
```

## 如何贡献

### 报告 Bug

请使用 GitHub Issues 报告 Bug，并包含以下信息：

- 问题描述
- 复现步骤
- 预期行为
- 实际行为
- 环境信息（浏览器、操作系统等）

### 提出新功能

在创建新功能前，请先通过 Issue 讨论其必要性。

### 代码审查

所有提交都需要经过代码审查。审查者会检查：

- 代码质量
- 测试覆盖率
- 文档完整性
- 是否符合项目规范

## 问题反馈

如有任何问题，请通过 [GitHub Issues](https://github.com/your-username/2048-game/issues) 反馈。

再次感谢你的贡献！
