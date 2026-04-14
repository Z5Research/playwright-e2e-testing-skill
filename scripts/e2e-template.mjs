import { chromium } from 'playwright';

/**
 * E2E Testing Template Script
 * Usage: Copy this file and customize test steps
 * 
 * E2E测试模板脚本
 * 使用方法: 复制此文件并修改测试步骤
 */

(async () => {
  try {
    console.log('🎬 E2E Testing Started\n');
    
    // Configuration | 配置
    const baseUrl = process.env.TEST_URL || 'http://localhost:3000';
    const timestamp = Date.now();
    const testEmail = `test${timestamp}@example.com`;
    
    // Launch Browser | 启动浏览器
    const browser = await chromium.launch({ 
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    const page = await browser.newPage({ 
      viewport: { width: 1920, height: 1080 } 
    });

    // ========== Step 1: User Registration & Login ==========
    // 步骤1: 用户注册登录
    console.log('📍 Step 1: User Registration & Login');
    
    // Registration | 注册
    await page.goto(`${baseUrl}/register`, { waitUntil: 'networkidle' });
    await page.fill('input[placeholder="Username"]', `TestUser${timestamp}`);
    await page.fill('input[placeholder="Email"]', testEmail);
    await page.fill('input[placeholder="Password"]', 'Test123456!');
    
    // Confirm password if needed | 如果需要确认密码
    const pwdInputs = await page.$$('input[type="password"]');
    if (pwdInputs.length >= 2) {
      await pwdInputs[1].fill('Test123456!');
    }
    
    await page.click('button:has-text("Register")');
    await page.waitForTimeout(3000);
    
    // Login | 登录
    await page.goto(`${baseUrl}/login`, { waitUntil: 'networkidle' });
    await page.fill('input[placeholder="Email"]', testEmail);
    await page.fill('input[placeholder="Password"]', 'Test123456!');
    await page.click('button:has-text("Login")');
    await page.waitForTimeout(3000);
    
    console.log('  ✅ Login successful');
    await page.screenshot({ path: 'TEST-01-login.png', fullPage: true });

    // ========== Step 2: Core Feature Testing ==========
    // 步骤2: 核心功能测试
    console.log('\n📍 Step 2: Core Feature Testing');
    
    // TODO: Add your test steps here
    // 在此添加你的测试步骤
    // Example:
    // await page.goto(`${baseUrl}/dashboard`);
    // await page.screenshot({ path: 'TEST-02-dashboard.png', fullPage: true });
    
    // ========== Step 3: Data Validation ==========
    // 步骤3: 数据验证
    console.log('\n📍 Step 3: Data Validation');
    
    // Check page element count | 检查页面元素数量
    const cards = await page.$$('.ant-card');
    console.log(`  📊 Found ${cards.length} card elements`);
    
    // Check text content | 检查文本内容
    // const text = await page.textContent('.some-element');
    // console.log(`  📝 Text content: ${text}`);
    
    // ========== Step 4: Tab Switching Test ==========
    // 步骤4: Tab切换测试
    console.log('\n📍 Step 4: Tab Switching Test');
    
    const tabs = await page.$$('.ant-tabs-tab');
    console.log(`  📊 Found ${tabs.length} tabs`);
    
    if (tabs.length > 0) {
      for (let i = 0; i < tabs.length; i++) {
        const tabText = await tabs[i].textContent();
        console.log(`  📝 Clicking tab: ${tabText}`);
        
        await tabs[i].click();
        await page.waitForTimeout(2000);
        await page.screenshot({ 
          path: `TEST-03-tab-${i + 1}.png`, 
          fullPage: true 
        });
      }
    }

    // ========== Step 5: Form Testing ==========
    // 步骤5: 表单测试
    console.log('\n📍 Step 5: Form Testing');
    
    // Example form interaction | 示例表单交互
    // const form = await page.$('form');
    // if (form) {
    //   await page.fill('#field1', 'value1');
    //   await page.click('button[type="submit"]');
    //   await page.waitForTimeout(3000);
    //   await page.screenshot({ path: 'TEST-04-form-result.png' });
    // }

    // ========== Step 6: API Response Verification ==========
    // 步骤6: API响应验证
    console.log('\n📍 Step 6: API Response Verification');
    
    // Example: Check API response | 示例：检查API响应
    // const response = await page.evaluate(async () => {
    //   const res = await fetch('/api/data');
    //   return await res.json();
    // });
    // console.log('  📊 API response:', response);

    // ========== Complete ==========
    // 完成
    await browser.close();
    
    console.log('\n✅ E2E Testing Complete');
    console.log('\n📊 Test Report:');
    console.log('  - Screenshots saved to current directory');
    console.log('  - Please review screenshots to verify results');
    console.log('  - Check console output for data validation');

  } catch (error) {
    console.error('\n❌ Error:', error.message);
    console.error('Stack trace:', error.stack);
    process.exit(1);
  }
})();