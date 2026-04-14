# Playwright E2E Testing Skill - 中文文档

**端到端测试自动化框架，支持截图验证**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Playwright](https://img.shields.io/badge/Playwright-1.40+-green.svg)](https://playwright.dev)
[![智午研究院](https://img.shields.io/badge/作者-智午研究院-blue.svg)](https://github.com/zhiwu-research)

---

## 📖 概述

一个为现代Web应用设计的完整端到端测试框架。本技能提供基于Playwright的自动化浏览器测试、系统化的截图验证和多层级的端到端数据校验。

**适合需要以下能力的团队：**
- ✅ 自动化视觉回归测试
- ✅ 全栈数据完整性验证
- ✅ 系统化的Bug发现流程
- ✅ 全面的测试文档化

---

## 🎯 核心特性

### 1. Playwright自动化
- 支持Chromium、Firefox、WebKit的跨浏览器测试
- 快速执行与并行测试支持
- 内置等待机制确保测试可靠性
- 开箱即用的跨浏览器兼容性

### 2. 截图验证系统
- 在每个测试步骤自动截图
- 为利益相关者提供可视化证明
- 规范的截图命名约定
- 支持全页面和元素级截图

### 3. 三层数据验证
```
┌─────────────┐
│   数据库    │ ← 查询实际数据
├─────────────┤
│   API层     │ ← 验证接口响应
├─────────────┤
│  前端展示   │ ← 检查UI显示
└─────────────┘
```

### 4. Bug发现方法论
- 系统化的截图分析
- 预期与实际对比
- 根因定位
- 优先级跟踪

### 5. 测试报告生成
- 全面的测试报告
- 基于证据的文档
- 截图归档
- Bug跟踪集成

---

## 🚀 快速开始

### 安装

```bash
# 克隆仓库
git clone https://github.com/zhiwu-research/playwright-e2e-testing-skill.git

# 进入目录
cd playwright-e2e-testing-skill

# 安装依赖
npm install

# 安装Playwright浏览器
npx playwright install chromium
```

### 基本使用

```javascript
import { chromium } from 'playwright';

(async () => {
  // 启动浏览器
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  
  // 导航并测试
  await page.goto('http://localhost:3000');
  await page.fill('input[placeholder="邮箱"]', 'test@example.com');
  await page.click('button:has-text("登录")');
  
  // 截图
  await page.screenshot({ path: 'login-result.png', fullPage: true });
  
  await browser.close();
})();
```

---

## 📋 测试工作流

### 阶段1: 测试准备
- [ ] 定义测试目标和范围
- [ ] 识别关键用户流程
- [ ] 准备测试环境
- [ ] 创建测试数据

### 阶段2: 测试执行
- [ ] 运行自动化测试脚本
- [ ] 在每步捕获截图
- [ ] 记录API响应
- [ ] 记录时间指标

### 阶段3: 分析
- [ ] 审查所有截图
- [ ] 与预期结果对比
- [ ] 跨层数据验证
- [ ] 识别差异

### 阶段4: 解决
- [ ] 基于证据记录Bug
- [ ] 分配优先级
- [ ] 修复问题
- [ ] 重测验证

---

## 🎓 选择器指南

### 现代框架选择器

| 框架 | 选择器模式 | 示例 |
|------|-----------|------|
| Ant Design | `.ant-tabs-tab` | Tab元素 |
| Material UI | `.MuiButton-root` | 按钮 |
| Bootstrap | `.btn-primary` | 主要按钮 |
| Tailwind | `[class*="btn"]` | 样式按钮 |
| 通用 | `[data-testid="xxx"]` | 测试ID |

### 最佳实践

```javascript
// ✅ 好: 灵活且有弹性
await page.fill('input[placeholder="邮箱"]', 'test@example.com');
await page.click('button:has-text("提交")');

// ❌ 避免: 脆弱且易碎
await page.fill('#email-field-123', 'test@example.com');
await page.click('#submit-btn-v2');
```

---

## 📸 截图命名规范

| 前缀 | 用途 | 示例 |
|------|------|------|
| `STEP-XX` | 顺序测试步骤 | `STEP-01-homepage.png` |
| `FLOW-XX` | 功能流程 | `FLOW-02-checkout.png` |
| `VERIFY-XX` | 数据验证 | `VERIFY-03-user-list.png` |
| `FINAL-XX` | 最终状态 | `FINAL-04-success.png` |
| `DEBUG-XX` | 调试证据 | `DEBUG-05-error-state.png` |

---

## 🧪 数据验证模式

### 数据库验证

```bash
# 检查记录数
sqlite3 database.db "SELECT COUNT(*) FROM users;"

# 验证特定数据
sqlite3 database.db "SELECT email FROM users WHERE id=1;"
```

### API响应验证

```javascript
// 获取并验证API响应
const response = await page.evaluate(async () => {
  const res = await fetch('/api/users');
  return await res.json();
});

console.log('API返回:', response.length, '个用户');
```

### 前端显示验证

```javascript
// 统计渲染元素
const userCards = await page.$$('.user-card');
console.log('前端显示:', userCards.length, '个卡片');

// 验证文本内容
const title = await page.textContent('h1');
console.log('页面标题:', title);
```

---

## 🐛 Bug发现方法论

### 步骤1: 截图分析
- 仔细审查每张截图
- 查找视觉异常
- 检查元素定位
- 验证文本内容

### 步骤2: 数据验证
- 查询数据库预期数据
- 对比API响应
- 验证前端显示匹配

### 步骤3: 根因定位
- 追踪从后端到前端的数据流
- 检查API响应结构
- 验证状态管理

### 步骤4: 文档化
- 用截图记录Bug
- 记录预期与实际行为
- 分配优先级
- 跟踪解决过程

---

## 📊 测试报告模板

```markdown
# 端到端测试报告

## 测试信息
- **日期**: YYYY-MM-DD
- **环境**: 开发/预发/生产
- **测试人员**: [姓名]
- **时长**: XX 分钟

## 测试范围
- 功能1: 用户认证
- 功能2: 数据管理
- 功能3: API集成

## 结果摘要

| 功能 | 状态 | 截图数 | 备注 |
|------|------|--------|------|
| 登录 | ✅ 通过 | 3 | 截图已附 |
| CRUD | ⚠️ 警告 | 5 | 轻微UI问题 |
| API | ✅ 通过 | 2 | 所有接口正常 |

## 发现的问题

### Bug #1: 登录重定向
- **优先级**: P0
- **状态**: 已修复
- **证据**: STEP-03-redirect.png
- **解决方案**: 更新路由逻辑

## 证据
- 截图: 10个文件
- API日志: 已附
- 数据库查询: 已执行
```

---

## 🔧 常见模式

### 用户认证流程

```javascript
// 注册
await page.goto('/register');
await page.fill('input[placeholder="用户名"]', 'testuser');
await page.fill('input[placeholder="邮箱"]', 'test@example.com');
await page.fill('input[placeholder="密码"]', 'SecurePass123!');
await page.click('button:has-text("注册")');
await page.waitForTimeout(3000);

// 登录
await page.goto('/login');
await page.fill('input[placeholder="邮箱"]', 'test@example.com');
await page.fill('input[placeholder="密码"]', 'SecurePass123!');
await page.click('button:has-text("登录")');
await page.waitForTimeout(3000);
await page.screenshot({ path: 'STEP-01-login.png' });
```

### 表单提交测试

```javascript
// 填充表单字段
await page.fill('#name', '张三');
await page.fill('#email', 'zhang@example.com');
await page.selectOption('#country', 'CN');

// 提交表单
await page.click('button[type="submit"]');

// 等待响应
await page.waitForTimeout(5000);

// 验证结果
await page.screenshot({ path: 'STEP-02-form-result.png' });
```

### Tab导航测试

```javascript
// 查找所有Tab
const tabs = await page.$$('.ant-tabs-tab');

// 测试每个Tab
for (let i = 0; i < tabs.length; i++) {
  await tabs[i].click();
  await page.waitForTimeout(2000);
  await page.screenshot({ 
    path: `STEP-03-tab-${i + 1}.png` 
  });
}
```

---

## 🏢 关于智午研究院

智午研究院成立于2026年，专注于：
- AI驱动的内容生成
- 测试自动化框架
- 开发者生产力工具
- 媒体制作流程

**使命**: 为开发者提供实用、经实战验证的工具。

---

## 📄 许可证

MIT License

Copyright (c) 2026 智午研究院 (Zhiwu Research Institute)

特此免费授予任何获得本软件副本和相关文档文件（"软件"）的人不受限制地处置该软件的权利，包括不受限制地使用、复制、修改、合并、发布、分发、再许可和/或出售该软件副本，以及再授权被配发了本软件的人如上的权利，须在下列条件下：

上述版权声明和本许可声明应包含在该软件的所有副本或实质成分中。

本软件按"原样"提供，不提供任何形式的担保，包括但不限于适销性、特定用途适用性和非侵权性的担保。在任何情况下，作者或版权持有人不对任何索赔、损害或其他责任负责，无论是在合同诉讼、侵权行为或其他方面，由软件或软件的使用或其他交易引起。

---

## 🤝 贡献指南

欢迎贡献！请遵循以下步骤：

1. Fork本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启Pull Request

---

## 📬 联系方式

- **GitHub**: [@zhiwu-research](https://github.com/zhiwu-research)
- **Issues**: [GitHub Issues](https://github.com/zhiwu-research/playwright-e2e-testing-skill/issues)

---

**由智午研究院用❤️构建**

**如果这个项目对你的测试工作有帮助，请给一个 Star ⭐**