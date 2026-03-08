import { test, expect } from '@playwright/test';

/**
 * Visual regression tests.
 *
 * First run: snapshots are created and stored in tests/snapshots/.
 * Subsequent runs: Playwright diffs the page against the baseline.
 * To update baselines after intentional design changes:
 *   npx playwright test --update-snapshots
 */

test.describe('Visual regression', () => {
  test('full page — desktop (1280px)', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/');
    // Wait for fonts/styles to settle
    await page.waitForLoadState('networkidle');
    await expect(page).toHaveScreenshot('full-page-desktop.png', {
      fullPage: true,
      animations: 'disabled',
    });
  });

  test('full page — mobile (375px)', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await expect(page).toHaveScreenshot('full-page-mobile.png', {
      fullPage: true,
      animations: 'disabled',
    });
  });

  test('hero section', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    const hero = page.locator('section.hero');
    await expect(hero).toHaveScreenshot('hero.png', { animations: 'disabled' });
  });

  test('services section', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    const services = page.locator('#services');
    await expect(services).toHaveScreenshot('services.png', { animations: 'disabled' });
  });

  test('about section', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    const about = page.locator('#about');
    await expect(about).toHaveScreenshot('about.png', { animations: 'disabled' });
  });

  test('contact section', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    const contact = page.locator('#contact');
    await expect(contact).toHaveScreenshot('contact.png', { animations: 'disabled' });
  });

  test('header', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    const header = page.getByRole('banner');
    await expect(header).toHaveScreenshot('header.png', { animations: 'disabled' });
  });

  test('footer', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    const footer = page.getByRole('contentinfo');
    await expect(footer).toHaveScreenshot('footer.png', { animations: 'disabled' });
  });
});
