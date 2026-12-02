import { expect, test, type Locator } from '@playwright/test';
import { open } from './helpers';

const keyBox = (well: Locator) =>
  well.evaluate((element) => {
    const key = element.querySelector(':scope > .mu-segmented-key')!.getBoundingClientRect();
    const box = element.getBoundingClientRect();
    return { left: Math.round(key.left - box.left), width: Math.round(key.width) };
  });

const itemBox = (well: Locator, item: Locator) =>
  Promise.all([well.boundingBox(), item.boundingBox()]).then(([box, own]) => ({ left: Math.round(own!.x - box!.x), width: Math.round(own!.width) }));

test('Tabs: arrow keys move between tabs and the key follows', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await open(page);
  const list = page.getByRole('tablist', { name: 'Settings sections' });
  const tabs = list.getByRole('tab');
  await tabs.first().focus();
  await page.keyboard.press('ArrowRight');
  await expect(tabs.nth(1)).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true');
  await expect(page.getByRole('tabpanel', { name: 'Notifications' })).toHaveText('What we tell you about, and how.');
  expect(await keyBox(list)).toEqual(await itemBox(list, tabs.nth(1)));
  await page.keyboard.press('ArrowLeft');
  await expect(tabs.first()).toBeFocused();
});

test('vertical tabs move down the column and the indicator fits the selected tab', async ({ page }) => {
  await open(page);
  const list = page.getByRole('tablist', { name: 'Report sections' });
  const first = list.getByRole('tab', { name: 'Overview' });
  const next = list.getByRole('tab', { name: 'History' });
  await first.focus();
  await page.keyboard.press('ArrowDown');
  await expect(next).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('tabpanel', { name: 'History' })).toBeVisible();
  const box = (await next.boundingBox())!;
  expect(box.y).toBeGreaterThan((await first.boundingBox())!.y);
  await expect.poll(() => list.locator('.mu-tabs-indicator').boundingBox()).toEqual(box);
});
