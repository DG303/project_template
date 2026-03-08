import { test, expect } from '@playwright/test';

test.describe('Header', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('logo is visible and links to home', async ({ page }) => {
    const header = page.getByRole('banner');
    const logo = header.getByRole('link', { name: /AetherOps home/i });
    await expect(logo).toBeVisible();
    await expect(logo).toHaveAttribute('href', '/');
  });

  test('nav links are present on desktop', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await expect(page.getByRole('link', { name: 'Services' }).first()).toBeVisible();
    await expect(page.getByRole('link', { name: 'About' }).first()).toBeVisible();
    await expect(page.getByRole('link', { name: 'Contact' }).first()).toBeVisible();
  });

  test('mobile menu toggle opens and closes nav', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    const menuBtn = page.getByRole('button', { name: /toggle navigation menu/i });
    await expect(menuBtn).toBeVisible();

    // Nav is closed by default on mobile
    const nav = page.locator('#nav-menu');
    await expect(nav).not.toHaveClass(/header__nav--open/);

    // Open menu
    await menuBtn.click();
    await expect(nav).toHaveClass(/header__nav--open/);

    // Close menu
    await menuBtn.click();
    await expect(nav).not.toHaveClass(/header__nav--open/);
  });
});

test.describe('Hero section', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('headline is visible', async ({ page }) => {
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Intelligent operations');
  });

  test('"Get started" CTA links to #contact', async ({ page }) => {
    const cta = page.getByRole('link', { name: 'Get started' });
    await expect(cta).toBeVisible();
    await expect(cta).toHaveAttribute('href', '#contact');
  });

  test('"Learn more" CTA links to #services', async ({ page }) => {
    const cta = page.getByRole('link', { name: 'Learn more' });
    await expect(cta).toBeVisible();
    await expect(cta).toHaveAttribute('href', '#services');
  });
});

test.describe('Services section', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('section heading is visible', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Capabilities' })).toBeVisible();
  });

  test('all three service cards are present', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Automation' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Observability' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Reliability' })).toBeVisible();
  });
});

test.describe('About section', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('section heading is visible', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Built for trust' })).toBeVisible();
  });

  test('trust bullet points are rendered', async ({ page }) => {
    const section = page.locator('#about');
    await expect(section.getByText(/SOC 2 ready/)).toBeVisible();
    await expect(section.getByText(/explainable decisions/)).toBeVisible();
    await expect(section.getByText(/Your data, your control/)).toBeVisible();
  });
});

test.describe('Contact section', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('section heading is visible', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Ready to get started?' })).toBeVisible();
  });

  test('email link is correct', async ({ page }) => {
    const emailLink = page.getByRole('link', { name: /hello@aetherops\.ai/i });
    await expect(emailLink).toBeVisible();
    await expect(emailLink).toHaveAttribute('href', 'mailto:hello@aetherops.ai');
  });
});

test.describe('Footer', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('footer logo links to home', async ({ page }) => {
    const footerLogos = page.getByRole('link', { name: /AetherOps home/i });
    // footer logo is the second one (header has the first)
    await expect(footerLogos.last()).toHaveAttribute('href', '/');
  });

  test('footer nav links are present', async ({ page }) => {
    const footer = page.getByRole('contentinfo');
    await expect(footer.getByRole('link', { name: 'Services' })).toBeVisible();
    await expect(footer.getByRole('link', { name: 'About' })).toBeVisible();
    await expect(footer.getByRole('link', { name: 'Contact' })).toBeVisible();
  });

  test('copyright notice contains current year', async ({ page }) => {
    const year = new Date().getFullYear().toString();
    const footer = page.getByRole('contentinfo');
    await expect(footer.getByText(new RegExp(year))).toBeVisible();
  });
});
