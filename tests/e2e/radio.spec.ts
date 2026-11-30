import { expect, test, type Locator } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

const radio = (scope: Locator, label: string): Locator =>
  scope
    .locator('.u-radio')
    .filter({ has: scope.page().locator(`.u-radio__label:text-is("${label}")`) });

test('radio：选择、状态、尺寸与按钮外观', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('#app > *')).not.toHaveCount(0);
  await captureStep(page, testInfo, '01-entry');

  const basic = page.locator('#app');
  const pro = radio(basic, '专业版');
  await pro.click();
  await expect(pro.locator('input')).toBeChecked();
  await expect(basic.locator('.demo-value')).toContainText('当前值：pro');
  await expect(basic.locator('.demo-value')).toContainText('已选择：pro');
  await captureStep(page, testInfo, '02-selected');

  const states = page.locator('#states');
  await expect(states.locator('.u-radio')).toHaveCount(5);
  const readonlyUnchecked = radio(states, '只读未选中');
  await readonlyUnchecked.click();
  await expect(readonlyUnchecked.locator('input')).not.toBeChecked();
  const disabledChecked = radio(states, '禁用已选中');
  await expect(disabledChecked.locator('input')).toBeDisabled();
  await expect(disabledChecked.locator('input')).toBeChecked();
  await captureStep(page, testInfo, '03-states');

  const sizes = page.locator('#sizes');
  await expect(sizes.locator('.u-radio--sm')).toHaveCount(1);
  await expect(sizes.locator('.u-radio--md')).toHaveCount(1);
  await expect(sizes.locator('.u-radio--lg')).toHaveCount(1);
  await captureStep(page, testInfo, '04-sizes');

  const variants = page.locator('#variants');
  await expect(variants.locator('.u-radio--button')).toHaveCount(3);
  const buttonB = variants
    .locator('.u-radio--button')
    .filter({ has: page.locator('.u-radio__label:text-is("选项 B")') });
  await buttonB.click();
  await expect(buttonB.locator('input')).toBeChecked();
  await expect(radio(variants, '禁用').locator('input')).toBeDisabled();
  await captureStep(page, testInfo, '05-variants');

  expect(errors).toEqual([]);
});
