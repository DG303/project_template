import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Accessibility — full page', () => {
  test('no axe violations on desktop', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations).toEqual([]);
  });

  test('no axe violations on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations).toEqual([]);
  });
});

test.describe('Accessibility — section scoped', () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/');
    await page.waitForLoadState('networkidle');
  });

  test('header has no violations', async ({ page }) => {
    const results = await new AxeBuilder({ page })
      .include('header')
      .analyze();
    expect(results.violations).toEqual([]);
  });

  test('hero section has no violations', async ({ page }) => {
    const results = await new AxeBuilder({ page })
      .include('section.hero')
      .analyze();
    expect(results.violations).toEqual([]);
  });

  test('services section has no violations', async ({ page }) => {
    const results = await new AxeBuilder({ page })
      .include('#services')
      .analyze();
    expect(results.violations).toEqual([]);
  });

  test('about section has no violations', async ({ page }) => {
    const results = await new AxeBuilder({ page })
      .include('#about')
      .analyze();
    expect(results.violations).toEqual([]);
  });

  test('contact section has no violations', async ({ page }) => {
    const results = await new AxeBuilder({ page })
      .include('#contact')
      .analyze();
    expect(results.violations).toEqual([]);
  });

  test('footer has no violations', async ({ page }) => {
    const results = await new AxeBuilder({ page })
      .include('footer')
      .analyze();
    expect(results.violations).toEqual([]);
  });
});

test.describe('Accessibility — mobile nav interaction', () => {
  test('open mobile menu has no violations', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    // Open the mobile menu before scanning
    await page.getByRole('button', { name: /toggle navigation menu/i }).click();

    const results = await new AxeBuilder({ page })
      .include('header')
      .analyze();
    expect(results.violations).toEqual([]);
  });
});
