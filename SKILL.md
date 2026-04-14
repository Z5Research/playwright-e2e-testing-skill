# 端到端测试技能

**描述**: 完整的端到端测试流程，包含自动化截图、Bug发现、数据验证和测试报告生成。

**触发词**: 端到端测试、E2E测试、完整流程测试、截图验证

---

## 测试流程

### 1. 测试准备

- [ ] 确认测试目标（功能模块）
- [ ] 确认测试环境（本地/生产）
- [ ] 准备测试数据（用户账号、项目ID）
- [ ] 准备测试脚本模板

### 2. 执行测试

- [ ] 自动化浏览器启动
- [ ] 用户注册登录流程
- [ ] 功能模块测试
- [ ] 每个步骤截图
- [ ] 数据验证

### 3. 结果分析

- [ ] 查看所有截图
- [ ] 发现Bug并记录
- [ ] 数据库验证
- [ ] API响应验证
- [ ] 生成测试报告

### 4. Bug修复

- [ ] 优先级评估
- [ ] 修复代码
- [ ] 重新测试验证
- [ ] 更新测试报告

---

## 测试工具

### Playwright配置

```javascript
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
```

### 截图规范

```javascript
await page.screenshot({ path: 'TEST-XX-description.png', fullPage: true });
```

### 选择器技巧

- Ant Design Form: `input[placeholder="xxx"]`
- Ant Design Tabs: `.ant-tabs-tab`
- Ant Design Card: `.ant-card`
- Button: `button:has-text("xxx")`

---

## 数据验证

### 数据库检查

```bash
sqlite3 prisma/dev.db "SELECT COUNT(*) FROM Table WHERE condition;"
```

### API验证

```bash
curl -s http://localhost:3000/api/xxx | python3 -m json.tool
```

### 前端数据检查

```javascript
const elements = await page.$$('.ant-card');
console.log(`发现 ${elements.length} 个卡片`);
```

---

## 测试报告模板

### 基本信息

| 项目 | 内容 |
|------|------|
| 测试时间 | YYYY-MM-DD HH:MM |
| 测试人员 | Z6 |
| 测试类型 | E2E完整流程 |
| 测试环境 | 本地/生产 |

### 测试结果

| 功能 | 状态 | 验证方式 |
|------|------|---------|
| 功能1 | ✅ | 截图+数据 |
| 功能2 | ⚠️ | 发现Bug |

### Bug清单

| # | Bug | 影响 | 优先级 | 状态 |
|---|-----|------|--------|------|
| 1 | xxx | P0 | ✅已修复 |

### 截图清单

| 文件名 | 内容 | 状态 |
|--------|------|------|
| TEST-01 | xxx | ✅ |

---

## 关键经验

### 截图命名规范

- `STEP-XX`: 流程步骤
- `FLOW-XX`: 功能流程
- `VERIFY-XX`: 验证截图
- `FINAL-XX`: 最终状态
- `DEBUG-XX`: 调试截图

### Tab切换验证

**问题**: Ant Design Tabs的Tab元素可能在初始渲染时不存在

**解决**: 
```javascript
const tabs = await page.$$('.ant-tabs-tab');
// 或等待
await page.waitForSelector('.ant-tabs-tab', { timeout: 10000 });
```

### 数据链路验证

**关键**: 检查数据库 → API响应 → 前端展示

**示例**:
1. 数据库查询确认有数据
2. API返回数据检查
3. 前端元素数量验证

### Bug发现方法论

1. **看截图**: 认真查看每张截图内容
2. **对比预期**: 与预期功能对比
3. **检查数据**: 数据库是否有数据
4. **查日志**: API响应和错误信息

---

## 测试脚本模板

### 基础模板

```javascript
import { chromium } from 'playwright';

(async () => {
  try {
    console.log('🎬 E2E测试开始\\n');
    const browser = await chromium.launch({ headless: true });
    const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });

    const baseUrl = 'http://localhost:3001';
    
    // 测试步骤...
    
    await browser.close();
    console.log('\\n✅ 测试完成');
  } catch (e) {
    console.error('\\n❌ 错误:', e.message);
    process.exit(1);
  }
})();
```

### 完整流程模板

见 `scripts/e2e-template.mjs`

---

## 检查清单

### 功能测试

- [ ] 用户注册
- [ ] 用户登录
- [ ] JWT认证
- [ ] 数据创建
- [ ] 数据读取
- [ ] 数据更新
- [ ] 数据删除
- [ ] Tab切换
- [ ] 表单提交
- [ ] API调用

### 数据验证

- [ ] 数据库有记录
- [ ] API返回成功
- [ ] 前端显示正确
- [ ] 数量匹配预期
- [ ] 关联数据完整

### UI验证

- [ ] 页面正常渲染
- [ ] 元素正确显示
- [ ] 交互功能正常
- [ ] 错误提示正确

---

## 常见问题

### Q1: 选择器找不到元素

**解决**: 使用更灵活的选择器
```javascript
// 避免: input[id="username"]
// 使用: input[placeholder="用户名"]
```

### Q2: Tab切换后内容未更新

**解决**: 增加等待时间
```javascript
await tab.click();
await page.waitForTimeout(3000);
```

### Q3: 截图都是同一个页面

**解决**: 确认Tab切换成功
```javascript
// 检查Tab是否真的切换了
const activeTab = await page.$('.ant-tabs-tab-active');
```

### Q4: 数据显示为0

**解决**: 检查完整数据链路
1. 数据库查询
2. API响应
3. 前端查询逻辑

---

## 最佳实践

1. **分层测试**: 先测基础页面，再测完整流程
2. **快速验证**: 发现问题立即修复并重新测试
3. **数据驱动**: 用数据库验证确认功能真正可用
4. **认真看截图**: 不要只生成截图，要仔细分析
5. **记录经验**: 每次测试记录问题和解决方案

---

## 参考案例

### 智午AI漫剧E2E测试

**测试时间**: 2026-04-14
**测试轮次**: 5轮
**截图数量**: 36张
**发现Bug**: 4个
**修复时间**: ~2小时

**关键成果**:
- React SPA完整流程验证
- 角色一致性系统验证
- 视频生成合成验证

**详细报告**: 见 `references/zhiwu-ai-drama-e2e-test.md`

---

## 输出规范

### 测试报告

生成位置: 项目根目录或 `frontend/`
文件名: `E2E_TEST_REPORT.md`

### 截图文件

生成位置: `frontend/` 目录
命名规范: `TEST-XX-description.png`

### 测试脚本

位置: `scripts/` 目录
命名: `test-xxx.mjs`

---

**技能创建**: Z6
**创建时间**: 2026-04-14
**版本**: v1.0.0