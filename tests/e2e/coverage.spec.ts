import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('radio：受控、非受控与只读变更事件', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/?coverage=1');
  const scope = page.locator('#coverage-radio');
  await expect(scope).toBeVisible();
  await scope.scrollIntoViewIfNeeded();
  await expect(scope.locator('#coverage-radio-log')).toHaveText('受控=a｜非受控变化=0｜只读变化=0');
  await captureStep(page, testInfo, '01-entry', {
    selector: '#coverage-radio',
    kind: 'focus',
  });

  const labelFor = (inputId: string) =>
    scope.locator('label.u-radio').filter({ has: page.locator(`#${inputId}`) });

  const plain = labelFor('coverage-radio-plain');
  await plain.click();
  await expect(page.locator('#coverage-radio-plain')).toBeChecked();
  await expect(scope.locator('#coverage-radio-log')).toHaveText('受控=a｜非受控变化=1｜只读变化=0');
  await captureStep(page, testInfo, '02-uncontrolled', {
    selector: '#coverage-radio-uncontrolled',
    kind: 'after',
  });

  const optionB = labelFor('coverage-radio-b');
  await optionB.click();
  await expect(page.locator('#coverage-radio-b')).toBeChecked();
  await expect(scope.locator('#coverage-radio-log')).toContainText('受控=b');
  const optionA = labelFor('coverage-radio-a');
  await optionA.click();
  await expect(page.locator('#coverage-radio-a')).toBeChecked();
  await expect(scope.locator('#coverage-radio-log')).toContainText('受控=a');
  await captureStep(page, testInfo, '03-controlled', {
    selector: '#coverage-radio-controlled',
    kind: 'after',
  });

  const readonly = labelFor('coverage-radio-readonly');
  await readonly.click();
  await expect(page.locator('#coverage-radio-readonly')).not.toBeChecked();
  await expect(scope.locator('#coverage-radio-log')).toHaveText('受控=a｜非受控变化=1｜只读变化=0');
  await captureStep(page, testInfo, '04-readonly', {
    selector: '#coverage-radio-log',
    kind: 'focus',
  });

  expect(errors).toEqual([]);
});
