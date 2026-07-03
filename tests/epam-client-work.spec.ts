import { test, expect } from '@playwright/test';

test('navigate from EPAM Services to Client Work page', async ({ page }) => {
  await test.step('Open EPAM homepage', async () => {
    await page.goto('https://www.epam.com/', { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveTitle(/EPAM/i);
  });

  await test.step('Open Services menu from the header', async () => {
    const servicesLink = page.getByRole('link', { name: 'Services' }).first();
    await expect(servicesLink).toBeVisible();
    await servicesLink.click();
  });

  await test.step('Navigate to Client Work', async () => {
    const clientWorkLink = page.getByRole('link', {
      name: /Explore Our Client Work|Client Work/i,
    });

    await expect(clientWorkLink).toBeVisible();
    await clientWorkLink.click();
  });

  await test.step('Verify Client Work page content is visible', async () => {
    await expect(page.getByRole('heading', { name: /Client Work/i })).toBeVisible();
  });
});
