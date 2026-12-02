import { expect, test } from '@playwright/test';
import { open } from './helpers';

test('Input: the label focuses the input while the box keeps its quiet edge', async ({ page }) => {
  await open(page);
  await page.locator('#field label', { hasText: 'Name' }).click();
  const input = page.getByRole('textbox', { name: 'Name' });
  await expect(input).toBeFocused();
  const box = page.locator('#field .mu-input-root').first();
  // Typing focus uses the caret; the existing border stays quiet.
  await expect(box).toHaveCSS('border-top-color', 'oklch(0.858 0.006 95)');
  // The border provides focus; no external outline or shadow.
  await expect(box).toHaveCSS('outline-style', 'none');
});

test('Input: decorations and padding focus the editable field while suffix buttons keep focus', async ({ page }) => {
  await open(page);
  const section = page.locator('#input');
  const search = section.getByRole('textbox', { name: 'Search notes' });
  const box = section.locator('.mu-input-root', { has: page.getByRole('textbox', { name: 'Search notes' }) });
  await box.locator('.mu-input-prefix svg').click();
  await page.keyboard.type('hello');
  await expect(search).toHaveValue('hello');
  await section.locator('.mu-input-suffix', { hasText: 'px' }).click();
  await expect(section.getByRole('spinbutton')).toBeFocused();
  await box.click({ position: { x: 2, y: 4 } });
  await expect(search).toBeFocused();
  const copy = section.getByRole('button', { name: 'Copy link' });
  await copy.click();
  await expect(section.getByRole('textbox', { name: 'Share link' })).not.toBeFocused();
});
