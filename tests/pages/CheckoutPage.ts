import { Locator, Page } from '@playwright/test';

/** Tunnel de commande : informations client, récapitulatif, confirmation. */
export class CheckoutPage {
  readonly page: Page;
  readonly title: Locator;
  // Étape 1 : informations
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly errorMessage: Locator;
  // Étape 2 : récapitulatif
  readonly itemPrices: Locator;
  readonly subtotalLabel: Locator;
  readonly taxLabel: Locator;
  readonly totalLabel: Locator;
  readonly finishButton: Locator;
  // Étape 3 : confirmation
  readonly completeHeader: Locator;
  readonly cartBadge: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.locator('[data-test="title"]');
    this.firstNameInput = page.locator('[data-test="firstName"]');
    this.lastNameInput = page.locator('[data-test="lastName"]');
    this.postalCodeInput = page.locator('[data-test="postalCode"]');
    this.continueButton = page.locator('[data-test="continue"]');
    this.errorMessage = page.locator('[data-test="error"]');
    this.itemPrices = page.locator('[data-test="inventory-item-price"]');
    this.subtotalLabel = page.locator('[data-test="subtotal-label"]');
    this.taxLabel = page.locator('[data-test="tax-label"]');
    this.totalLabel = page.locator('[data-test="total-label"]');
    this.finishButton = page.locator('[data-test="finish"]');
    this.completeHeader = page.locator('[data-test="complete-header"]');
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
  }

  /** Remplit le formulaire client ; une valeur vide laisse le champ vide. */
  async fillCustomerInfo(firstName: string, lastName: string, postalCode: string): Promise<void> {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
    await this.continueButton.click();
  }

  async finish(): Promise<void> {
    await this.finishButton.click();
  }

  /** Convertit « Item total: $29.99 » ou « $9.99 » en nombre. */
  static parseAmount(text: string): number {
    const match = text.match(/\$(\d+(?:\.\d{2})?)/);
    if (!match) throw new Error(`Montant introuvable dans « ${text} »`);
    return Number(match[1]);
  }
}
