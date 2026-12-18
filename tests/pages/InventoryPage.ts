import { Locator, Page } from '@playwright/test';

/** Catalogue des produits (/inventory.html), affiché après une connexion réussie. */
export class InventoryPage {
  readonly page: Page;
  readonly title: Locator;
  readonly items: Locator;
  readonly itemNames: Locator;
  readonly itemPrices: Locator;
  readonly sortSelect: Locator;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.locator('[data-test="title"]');
    this.items = page.locator('[data-test="inventory-item"]');
    this.itemNames = page.locator('[data-test="inventory-item-name"]');
    this.itemPrices = page.locator('[data-test="inventory-item-price"]');
    this.sortSelect = page.locator('[data-test="product-sort-container"]');
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
  }

  /** Carte d'un produit retrouvée par son nom affiché (et non par sa position). */
  productCard(productName: string): Locator {
    return this.items.filter({ has: this.page.locator('[data-test="inventory-item-name"]', { hasText: productName }) });
  }

  async addToCart(productName: string): Promise<void> {
    await this.productCard(productName).getByRole('button', { name: 'Add to cart' }).click();
  }

  /** Trie le catalogue ; option = libellé visible, ex. « Price (low to high) ». */
  async sortBy(optionLabel: string): Promise<void> {
    await this.sortSelect.selectOption({ label: optionLabel });
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }
}
