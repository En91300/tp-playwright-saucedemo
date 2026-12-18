import { Locator, Page } from '@playwright/test';

/** Catalogue des produits (/inventory.html), affiché après une connexion réussie. */
export class InventoryPage {
  readonly page: Page;
  readonly title: Locator;
  readonly items: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.locator('[data-test="title"]');
    this.items = page.locator('[data-test="inventory-item"]');
  }
}
