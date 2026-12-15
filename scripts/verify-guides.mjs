import { themeSource, contrastRatio } from '../theme/create-theme.mjs';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { createPreviewServer } from './serve.mjs';
import { scenarios } from '../preview/src/scenarios.mjs';

const { cover } = themeSource.brand;
for (const key of ['text', 'secondary', 'accent']) assert.ok(contrastRatio(cover[key], cover.background) >= 4.5, key);
for (const key of ['button', 'buttonHover', 'buttonActive']) assert.ok(contrastRatio(cover.buttonText, cover[key]) >= 4.5, key);

const browser = await chromium.launch({ headless: true });
const server = await createPreviewServer();
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const base = 'http://127.0.0.1:' + server.address().port;
const errors = [];
try {
  const page = await browser.newPage({ reducedMotion: 'reduce' });
  page.setDefaultTimeout(5500);
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  const main = page.locator('main');
  const go = async id => {
    await page.goto(base + '/#' + id);
    await page.locator('.ds-route-' + id.split('?')[0]).waitFor();
  };
  const button = name => main.getByRole('button', { name, exact: true });
  const scenario = async id => {
    const item = scenarios.find(value => value.id === id);
    await main.getByRole('link', { name: item.title, exact: true }).click();
    await main.getByRole('heading', { name: item.title + '示例', exact: true }).waitFor();
  };
  await go('overview');
  await main.getByRole('link', { name: '场景指南' }).click();
  await button('阅读本期').click();
  await page.getByRole('dialog').getByText('清晨的第一班车').waitFor();
  await page.keyboard.press('Escape');
  await page.getByRole('dialog').waitFor({ state: 'hidden' });
  await scenario('data');
  await main.getByText('4,137').waitFor();
  await main.getByText('收藏量', { exact: true }).click();
  await main.getByText('303', { exact: true }).waitFor();
  await main.getByText('模拟周三数据缺失').click();
  await main.getByText(/暂不汇总/).waitFor();
  await scenario('checkout');
  await main.getByText('模拟仅剩 1 个席位').click();
  assert.ok(await button('确认模拟订单').isDisabled());
  const quantity = main.getByRole('spinbutton');
  await quantity.fill('1');
  await quantity.blur();
  await button('确认模拟订单').click();
  await main.getByText(/1 个席位 · ¥60/).waitFor();
  await button('返回修改').click();
  assert.equal(await quantity.inputValue(), '1');
  await page.keyboard.press('Control+k');
  const input = page.getByRole('textbox', { name: '搜索组件与规范' });
  await input.focus();
  await input.fill('智能助手');
  await input.press('Enter');
  await button('生成摘要').click();
  await button('停止生成').click();
  await main.getByText('已停止，原文已保留').waitFor();
  await button('重新生成').click();
  await button('采用摘要').click();
  await main.getByText('已采用当前摘要').waitFor();
  assert.match(page.url(), /patterns\?tab=assistant$/);
  await page.goBack();
  await button('确认模拟订单').waitFor();

  let layouts = 0;
  for (const colorScheme of ['light', 'dark']) {
    await page.emulateMedia({ colorScheme });
    await page.waitForFunction(mode => document.documentElement.dataset.theme === mode, colorScheme);
    for (const width of [320, 390, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      for (const id of ['overview', 'identity', 'colors', 'typography', 'layout', 'components', 'patterns', 'integration']) {
        await go(id);
        const check = async route => {
          const size = await page.evaluate(() => document.documentElement.scrollWidth);
          if (size > width) errors.push({ colorScheme, width, route, size });
          layouts++;
        };
        await check(id);
        if (id === 'patterns') for (const item of scenarios) {
          await scenario(item.id);
          await check(item.id);
        }
      }
    }
  }
  assert.deepEqual(errors, []);
  console.log('Guide interactions and ' + layouts + ' responsive layouts passed.');
} finally {
  await browser.close();
  await new Promise(resolve => server.close(resolve));
}
