# Playwright E2E Testing Skill - English Documentation

**End-to-End Testing Automation Framework with Screenshot Verification**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Playwright](https://img.shields.io/badge/Playwright-1.40+-green.svg)](https://playwright.dev)
[![Zhiwu Research](https://img.shields.io/badge/Author-Zhiwu%20Research-blue.svg)](https://github.com/zhiwu-research)

---

## 📖 Overview

A comprehensive end-to-end testing framework designed for modern web applications. This skill provides automated browser testing with Playwright, systematic screenshot verification, and multi-layer data validation.

**Perfect for teams who want:**
- ✅ Automated visual regression testing
- ✅ Data integrity validation across the stack
- ✅ Systematic bug discovery workflows
- ✅ Comprehensive test documentation

---

## 🎯 Key Features

### 1. Playwright Automation
- Headless browser testing across Chromium, Firefox, and WebKit
- Fast execution with parallel test support
- Built-in wait mechanisms for reliable testing
- Cross-browser compatibility out of the box

### 2. Screenshot Verification System
- Capture screenshots at every test step
- Visual proof for stakeholder reporting
- Screenshot naming conventions for organization
- Full-page and element-specific captures

### 3. Triple-Layer Data Validation
```
┌─────────────┐
│   Database  │ ← Query actual data
├─────────────┤
│    API      │ ← Verify responses
├─────────────┤
│  Frontend   │ ← Check UI display
└─────────────┘
```

### 4. Bug Discovery Methodology
- Systematic screenshot analysis
- Expected vs. actual comparison
- Root cause identification
- Priority-based tracking

### 5. Test Report Generation
- Comprehensive test reports
- Evidence-based documentation
- Screenshot archives
- Bug tracking integration

---

## 🚀 Quick Start

### Installation

```bash
# Clone repository
git clone https://github.com/zhiwu-research/playwright-e2e-testing-skill.git

# Navigate to directory
cd playwright-e2e-testing-skill

# Install dependencies
npm install

# Install Playwright browsers
npx playwright install chromium
```

### Basic Usage

```javascript
import { chromium } from 'playwright';

(async () => {
  // Launch browser
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  
  // Navigate and test
  await page.goto('http://localhost:3000');
  await page.fill('input[placeholder="Email"]', 'test@example.com');
  await page.click('button:has-text("Login")');
  
  // Capture screenshot
  await page.screenshot({ path: 'login-result.png', fullPage: true });
  
  await browser.close();
})();
```

---

## 📋 Testing Workflow

### Phase 1: Test Preparation
- [ ] Define test objectives and scope
- [ ] Identify critical user flows
- [ ] Prepare test environment
- [ ] Create test data

### Phase 2: Test Execution
- [ ] Run automated test scripts
- [ ] Capture screenshots at each step
- [ ] Log API responses
- [ ] Record timing metrics

### Phase 3: Analysis
- [ ] Review all screenshots
- [ ] Compare with expected results
- [ ] Validate data across layers
- [ ] Identify discrepancies

### Phase 4: Resolution
- [ ] Document bugs with evidence
- [ ] Assign priority levels
- [ ] Fix issues
- [ ] Re-test and verify

---

## 🎓 Selector Guide

### Modern Framework Selectors

| Framework | Selector Pattern | Example |
|-----------|------------------|---------|
| Ant Design | `.ant-tabs-tab` | Tab elements |
| Material UI | `.MuiButton-root` | Buttons |
| Bootstrap | `.btn-primary` | Primary buttons |
| Tailwind | `[class*="btn"]` | Styled buttons |
| Generic | `[data-testid="xxx"]` | Test IDs |

### Best Practices

```javascript
// ✅ Good: Flexible and resilient
await page.fill('input[placeholder="Email"]', 'test@example.com');
await page.click('button:has-text("Submit")');

// ❌ Avoid: Fragile and brittle
await page.fill('#email-field-123', 'test@example.com');
await page.click('#submit-btn-v2');
```

---

## 📸 Screenshot Naming Convention

| Prefix | Purpose | Example |
|--------|---------|---------|
| `STEP-XX` | Sequential test steps | `STEP-01-homepage.png` |
| `FLOW-XX` | Feature workflows | `FLOW-02-checkout.png` |
| `VERIFY-XX` | Data validation | `VERIFY-03-user-list.png` |
| `FINAL-XX` | End states | `FINAL-04-success.png` |
| `DEBUG-XX` | Debugging evidence | `DEBUG-05-error-state.png` |

---

## 🧪 Data Validation Patterns

### Database Verification

```bash
# Check record count
sqlite3 database.db "SELECT COUNT(*) FROM users;"

# Verify specific data
sqlite3 database.db "SELECT email FROM users WHERE id=1;"
```

### API Response Verification

```javascript
// Fetch and validate API response
const response = await page.evaluate(async () => {
  const res = await fetch('/api/users');
  return await res.json();
});

console.log('API returned:', response.length, 'users');
```

### Frontend Display Verification

```javascript
// Count rendered elements
const userCards = await page.$$('.user-card');
console.log('Frontend displays:', userCards.length, 'cards');

// Verify text content
const title = await page.textContent('h1');
console.log('Page title:', title);
```

---

## 🐛 Bug Discovery Methodology

### Step 1: Screenshot Analysis
- Review every screenshot carefully
- Look for visual anomalies
- Check element positioning
- Verify text content

### Step 2: Data Validation
- Query database for expected data
- Compare API responses
- Verify frontend display matches

### Step 3: Root Cause Identification
- Trace data flow from backend to frontend
- Check API response structures
- Verify state management

### Step 4: Documentation
- Record bug with screenshots
- Note expected vs. actual behavior
- Assign priority level
- Track resolution

---

## 📊 Test Report Template

```markdown
# E2E Test Report

## Test Information
- **Date**: YYYY-MM-DD
- **Environment**: Development/Staging/Production
- **Tester**: [Name]
- **Duration**: XX minutes

## Test Scope
- Feature 1: User Authentication
- Feature 2: Data Management
- Feature 3: API Integration

## Results Summary

| Feature | Status | Screenshots | Notes |
|---------|--------|-------------|-------|
| Login | ✅ Pass | 3 | Screenshot attached |
| CRUD | ⚠️ Warning | 5 | Minor UI issue |
| API | ✅ Pass | 2 | All endpoints working |

## Issues Found

### Bug #1: Login Redirect
- **Priority**: P0
- **Status**: Fixed
- **Evidence**: STEP-03-redirect.png
- **Resolution**: Updated routing logic

## Evidence
- Screenshots: 10 files
- API Logs: Attached
- Database Queries: Executed
```

---

## 🔧 Common Patterns

### User Authentication Flow

```javascript
// Registration
await page.goto('/register');
await page.fill('input[placeholder="Username"]', 'testuser');
await page.fill('input[placeholder="Email"]', 'test@example.com');
await page.fill('input[placeholder="Password"]', 'SecurePass123!');
await page.click('button:has-text("Register")');
await page.waitForTimeout(3000);

// Login
await page.goto('/login');
await page.fill('input[placeholder="Email"]', 'test@example.com');
await page.fill('input[placeholder="Password"]', 'SecurePass123!');
await page.click('button:has-text("Login")');
await page.waitForTimeout(3000);
await page.screenshot({ path: 'STEP-01-login.png' });
```

### Form Submission Testing

```javascript
// Fill form fields
await page.fill('#name', 'John Doe');
await page.fill('#email', 'john@example.com');
await page.selectOption('#country', 'US');

// Submit form
await page.click('button[type="submit"]');

// Wait for response
await page.waitForTimeout(5000);

// Verify result
await page.screenshot({ path: 'STEP-02-form-result.png' });
```

### Tab Navigation Testing

```javascript
// Find all tabs
const tabs = await page.$$('.ant-tabs-tab');

// Test each tab
for (let i = 0; i < tabs.length; i++) {
  await tabs[i].click();
  await page.waitForTimeout(2000);
  await page.screenshot({ 
    path: `STEP-03-tab-${i + 1}.png` 
  });
}
```

---

## 🏢 About Zhiwu Research Institute

Founded in 2026, Zhiwu Research Institute specializes in:
- AI-powered content creation
- Test automation frameworks
- Developer productivity tools
- Media production workflows

**Mission**: Empower developers with practical, battle-tested tools.

---

## 📄 License

MIT License

Copyright (c) 2026 智午研究院 (Zhiwu Research Institute)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

---

## 🤝 Contributing

We welcome contributions! Please:

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

---

## 📬 Contact

- **GitHub**: [@zhiwu-research](https://github.com/zhiwu-research)
- **Issues**: [GitHub Issues](https://github.com/zhiwu-research/playwright-e2e-testing-skill/issues)

---

**Built with ❤️ by Zhiwu Research Institute**

**Star ⭐ this repository if it helps your testing efforts!**