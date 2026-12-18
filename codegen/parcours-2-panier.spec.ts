// BROUILLON BRUT généré avec : npx playwright codegen https://www.saucedemo.com/
// Conservé tel quel pour montrer le point de départ. Il n'est PAS exécuté par la suite de tests.
// Seule modification : le mot de passe enregistré a été remplacé par process.env (aucun mot de passe dans le dépôt).
import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill(process.env.SAUCE_PASSWORD ?? '');
  await page.locator('[data-test="login-button"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
  await expect(page.locator('[data-test="shopping-cart-badge"]')).toContainText('2');
  await page.locator('[data-test="shopping-cart-link"]').click();
  await expect(page.locator('[data-test="inventory-item-name"]').first()).toContainText('Sauce Labs Backpack');
  await page.locator('[data-test="remove-sauce-labs-backpack"]').click();
  await expect(page.locator('[data-test="shopping-cart-badge"]')).toContainText('1');
  await page.locator('[data-test="continue-shopping"]').click();
  await page.locator('[data-test="product-sort-container"]').selectOption('lohi');
  await expect(page.locator('[data-test="inventory-item-name"]').first()).toContainText('Sauce Labs Onesie');
  await page.locator('[data-test="product-sort-container"]').selectOption('za');
  await expect(page.locator('[data-test="inventory-item-name"]').first()).toContainText('Test.allTheThings() T-Shirt (Red)');
});
