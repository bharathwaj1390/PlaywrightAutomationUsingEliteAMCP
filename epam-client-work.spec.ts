import { test, expect } from '@playwright/test';

test('Navigate to EPAM Client Work from Services header menu', async ({ page }) => {
  await page.goto('https://www.epam.com/');

  const servicesLink = page.getByRole('link', { name: 'Services' }).first();
  await expect(servicesLink).toBeVisible();
  await servicesLink.scrollIntoViewIfNeeded();
  await servicesLink.click();

  await expect(page).toHaveURL(/\/services(\/)?$/);

  const clientWorkLink = page.locator('main').getByRole('link', { name: /Explore Our Client Work/i }).first();
  await expect(clientWorkLink).toBeVisible();
  await clientWorkLink.click();

  await expect(page).toHaveURL(/\/services\/client-work/);
  await expect(page.getByRole('heading', { name: /Client Work/i }).first()).toBeVisible();
});
