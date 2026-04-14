# Playwright E2E Testing Skill

**End-to-End Testing Automation Framework with Screenshot Verification**

一个完整的端到端测试自动化框架，支持Playwright自动化、截图验证、数据链路检查和测试报告生成。

---

## Features | 特性

### 🎯 Core Capabilities | 核心能力

- **Automated Testing**: Playwright-powered browser automation
- **Screenshot Verification**: Capture and analyze every test step
- **Data Validation**: Database + API + Frontend triple-layer verification
- **Bug Tracking**: Systematic bug discovery and resolution workflow
- **Report Generation**: Comprehensive test reports with evidence

### 📋 Testing Process | 测试流程

1. **Preparation**: Define test scope, environment, and test data
2. **Execution**: Run automated tests with screenshot capture
3. **Analysis**: Review screenshots, identify bugs, validate data
4. **Resolution**: Fix issues, re-test, update reports

---

## Quick Start | 快速开始

### Installation | 安装

```bash
npm install -D playwright
npx playwright install chromium
```

### Basic Usage | 基本使用

```javascript
import { chromium } from 'playwright';

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });

await page.goto('http://localhost:3000');
await page.screenshot({ path: 'test-screenshot.png', fullPage: true });
```

---

## Selector Guide | 选择器指南

### Common Selectors | 常用选择器

| Element Type | Selector Pattern |
|--------------|------------------|
| Input Field | `input[placeholder="xxx"]` |
| Button | `button:has-text("xxx")` |
| Tab (Ant Design) | `.ant-tabs-tab` |
| Card (Ant Design) | `.ant-card` |
| Hoverable Card | `.ant-card-hoverable` |

### Best Practices | 最佳实践

```javascript
// ✅ Good: Flexible placeholder selector
await page.fill('input[placeholder="Username"]', 'testuser');

// ❌ Avoid: Fragile ID selector
await page.fill('input#username', 'testuser');
```

---

## Screenshot Naming Convention | 截图命名规范

| Prefix | Purpose | Example |
|--------|---------|---------|
| `STEP-XX` | Process steps | `STEP-01-login.png` |
| `FLOW-XX` | Feature flows | `FLOW-02-checkout.png` |
| `VERIFY-XX` | Validation shots | `VERIFY-03-data.png` |
| `FINAL-XX` | Final states | `FINAL-04-complete.png` |
| `DEBUG-XX` | Debugging shots | `DEBUG-05-error.png` |

---

## Data Validation | 数据验证

### Triple-Layer Verification | 三层验证法

```javascript
// 1. Database Check
// $ sqlite3 db.sqlite "SELECT COUNT(*) FROM users;"

// 2. API Response Check
const response = await fetch('/api/users');
const data = await response.json();
console.log('API returned:', data.length, 'items');

// 3. Frontend Display Check
const elements = await page.$$('.user-card');
console.log('Frontend displays:', elements.length, 'cards');
```

---

## Bug Discovery Methodology | Bug发现方法论

### Step-by-Step Analysis | 分步分析

1. **Review Screenshots**: Examine every screenshot carefully
2. **Compare Expectations**: Compare with expected functionality
3. **Check Data Flow**: Verify database → API → frontend chain
4. **Review Logs**: Check API responses and error messages
5. **Document Findings**: Record issues with evidence

### Bug Priority Levels | Bug优先级

| Level | Impact | Action |
|-------|--------|--------|
| P0 | Critical | Fix immediately |
| P1 | High | Fix within current sprint |
| P2 | Medium | Plan for next sprint |
| P3 | Low | Backlog |

---

## Test Report Template | 测试报告模板

### Test Summary | 测试概要

```markdown
## Test Information
- **Date**: YYYY-MM-DD
- **Tester**: [Name/Bot]
- **Type**: E2E Complete Flow
- **Environment**: Local/Production

## Test Results

| Feature | Status | Verification |
|---------|--------|--------------|
| Feature 1 | ✅ | Screenshot + Data |
| Feature 2 | ⚠️ | Bug Found |

## Bug List

| # | Bug | Priority | Status |
|---|-----|----------|--------|
| 1 | Description | P0 | ✅ Fixed |

## Screenshots

| File | Description | Status |
|------|-------------|--------|
| TEST-01 | Login page | ✅ |
```

---

## Common Patterns | 常见模式

### User Authentication Flow | 用户认证流程

```javascript
// Registration
await page.goto('/register');
await page.fill('input[placeholder="Username"]', username);
await page.fill('input[placeholder="Email"]', email);
await page.fill('input[placeholder="Password"]', password);
await page.click('button:has-text("Register")');

// Login
await page.goto('/login');
await page.fill('input[placeholder="Email"]', email);
await page.fill('input[placeholder="Password"]', password);
await page.click('button:has-text("Login")');
```

### Tab Switching | Tab切换

```javascript
const tabs = await page.$$('.ant-tabs-tab');
for (const tab of tabs) {
  await tab.click();
  await page.waitForTimeout(2000);
  await page.screenshot({ path: 'tab-screenshot.png' });
}
```

### Form Submission | 表单提交

```javascript
// Fill form
await page.fill('#field1', 'value1');
await page.fill('#field2', 'value2');

// Submit
await page.click('button[type="submit"]');

// Wait for response
await page.waitForTimeout(3000);

// Verify
await page.screenshot({ path: 'form-result.png' });
```

---

## Troubleshooting | 问题排查

### Issue: Element Not Found | 元素未找到

```javascript
// Solution: Use flexible selectors
// ❌ await page.$('#specific-id')
// ✅ await page.$('input[placeholder*="keyword"]')
```

### Issue: Tab Content Not Updating | Tab内容未更新

```javascript
// Solution: Add proper wait time
await tab.click();
await page.waitForTimeout(3000); // Wait for content to load
```

### Issue: Screenshots Look Identical | 截图相同

```javascript
// Solution: Verify tab actually switched
const activeTab = await page.$('.ant-tabs-tab-active');
const text = await activeTab.textContent();
console.log('Active tab:', text);
```

---

## Best Practices | 最佳实践

### ✅ Do | 应该

- Use layered testing: basic pages → complete flows
- Fix bugs immediately and re-test
- Verify with database queries
- Review every screenshot carefully
- Document experiences and solutions

### ❌ Don't | 不应该

- Don't only generate screenshots without reviewing
- Don't skip data verification
- Don't ignore wait times
- Don't use fragile selectors

---

## Scripts | 脚本

### Template Script | 模板脚本

See `scripts/e2e-template.mjs` for a complete testing template.

### Usage | 使用方法

```bash
node scripts/e2e-template.mjs
```

---

## Examples | 示例案例

See `references/example-e2e-test.md` for real-world testing examples including:
- 36 test screenshots
- 5 testing rounds
- 4 bug fixes
- Complete data chain verification

---

## Contributing | 贡献

Contributions welcome! Please read our contributing guidelines before submitting PRs.

---

## License | 许可证

MIT License

---

## Author | 作者

Created by AI Testing Agent

**Version**: 1.0.0  
**Last Updated**: 2024