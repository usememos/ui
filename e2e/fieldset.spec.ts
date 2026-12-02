import { expect, test } from '@playwright/test';
import { open } from './helpers';

test('Fieldset: the legend sits 4px above its options, closer than the 8px between them', async ({ page }) => {
  await open(page);
  const fieldset = page.locator('#field').getByRole('group', { name: 'Notifications' });
  const [legend, first, second] = await Promise.all([fieldset.locator('.mu-fieldset-legend').boundingBox(), fieldset.locator('.mu-field-root').nth(0).boundingBox(), fieldset.locator('.mu-field-root').nth(1).boundingBox()]);
  expect(Math.round(first!.y - (legend!.y + legend!.height))).toBe(4);
  expect(Math.round(second!.y - (first!.y + first!.height))).toBe(8);
});

test('related fields sit 12px apart and a new group starts 16px below them', async ({ page }) => {
  await open(page);
  const section = page.locator('#field');
  const hint = (await section.getByText('Shown on your public profile.').boundingBox())!;
  const email = (await section.locator('label', { hasText: 'Email' }).boundingBox())!;
  expect(email.y - hint.y - hint.height).toBe(12);
  const about = (await section.getByRole('textbox', { name: 'About' }).boundingBox())!;
  const legend = (await section.getByText('Notifications', { exact: true }).boundingBox())!;
  expect(legend.y - about.y - about.height).toBe(16);
});
