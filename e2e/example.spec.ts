import { test, expect } from "@playwright/test";

test("homepage loads correctly", async ({ page }) => {
  await page.goto("/");

  // Check that the page loads
  await expect(page).toHaveTitle(/Maria/);

  // Check that the hero section is visible
  const heroSection = page.locator("#hero");
  await expect(heroSection).toBeVisible();

  // Check that navigation links are present
  const navLinks = page.locator(".nav-link");
  await expect(navLinks.first()).toBeVisible();
});

test("theme toggle works", async ({ page }) => {
  await page.goto("/");

  // Find and click theme toggle button
  const themeToggle = page.locator(".theme-toggle");
  await expect(themeToggle).toBeVisible();

  await themeToggle.click();

  // Check that theme attribute changed
  const html = page.locator("html");
  const theme = await html.getAttribute("data-theme");
  expect(theme).toBe("light");
});

test("project search works", async ({ page }) => {
  await page.goto("/#proyectos");

  // Find search input
  const searchInput = page.locator(".search-input");
  await expect(searchInput).toBeVisible();

  // Type in search
  await searchInput.fill("Medu");

  // Wait for results
  await page.waitForTimeout(500);

  // Check that projects are filtered
  const projectCards = page.locator(".gallery-card");
  await expect(projectCards.first()).toBeVisible();
});

test("navigation works", async ({ page }) => {
  await page.goto("/");

  // Click on projects link
  const projectsLink = page.locator('a[href="#proyectos"]');
  await projectsLink.click();

  // Check that we scrolled to projects section
  const projectsSection = page.locator("#proyectos");
  await expect(projectsSection).toBeInViewport();
});

test("english page loads correctly", async ({ page }) => {
  await page.goto("/en/");

  // Check that the page loads
  await expect(page).toHaveTitle(/Maria/);

  // Check that the hero section is visible
  const heroSection = page.locator("#hero");
  await expect(heroSection).toBeVisible();

  // Check that navigation links are present
  const navLinks = page.locator(".nav-link");
  await expect(navLinks.first()).toBeVisible();

  // Check the language toggle points back to Spanish
  const langToggle = page.locator(".lang-toggle");
  await expect(langToggle).toBeVisible();
  await expect(langToggle).toHaveAttribute("href", "/");
});

test("language toggle switches to english", async ({ page }) => {
  await page.goto("/");

  // Click the language toggle (ES -> EN)
  const langToggle = page.locator(".lang-toggle");
  await expect(langToggle).toBeVisible();

  await Promise.all([
    page.waitForURL("**/en/"),
    langToggle.click(),
  ]);

  await expect(page).toHaveURL(/\/en\/$/);
  await expect(page.locator("#hero")).toBeVisible();
});
