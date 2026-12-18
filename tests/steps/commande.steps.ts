import { Then, When } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CheckoutPage } from '../pages/CheckoutPage';
import { cartPage, checkoutPage, page } from '../support/hooks';

When('je passe à la caisse', async () => {
  await cartPage.checkout();
  await expect(checkoutPage.title).toHaveText('Checkout: Your Information');
});

When(
  'je renseigne le prénom {string}, le nom {string} et le code postal {string}',
  async (firstName: string, lastName: string, postalCode: string) => {
    await checkoutPage.fillCustomerInfo(firstName, lastName, postalCode);
  }
);

Then(
  'le récapitulatif affiche un sous-total de {string}, une taxe de {string} et un total de {string}',
  async (subtotal: string, tax: string, total: string) => {
    await expect(checkoutPage.title).toHaveText('Checkout: Overview');
    await expect(checkoutPage.subtotalLabel).toHaveText(`Item total: ${subtotal}`);
    await expect(checkoutPage.taxLabel).toHaveText(`Tax: ${tax}`);
    await expect(checkoutPage.totalLabel).toHaveText(`Total: ${total}`);
  }
);

Then('le sous-total correspond à la somme des articles', async () => {
  const prices = (await checkoutPage.itemPrices.allTextContents()).map(CheckoutPage.parseAmount);
  const subtotal = CheckoutPage.parseAmount(await checkoutPage.subtotalLabel.innerText());
  expect(subtotal).toBeCloseTo(prices.reduce((sum, p) => sum + p, 0), 2);
});

Then('le total est égal au sous-total plus la taxe', async () => {
  const subtotal = CheckoutPage.parseAmount(await checkoutPage.subtotalLabel.innerText());
  const tax = CheckoutPage.parseAmount(await checkoutPage.taxLabel.innerText());
  const total = CheckoutPage.parseAmount(await checkoutPage.totalLabel.innerText());
  expect(total).toBeCloseTo(subtotal + tax, 2);
});

When('je valide la commande', async () => {
  await checkoutPage.finish();
});

Then('la confirmation {string} est affichée', async (message: string) => {
  await expect(page).toHaveURL(/\/checkout-complete\.html$/);
  await expect(checkoutPage.completeHeader).toHaveText(message);
});

Then('le panier est vide', async () => {
  // Après la commande, le badge disparaît : plus aucun article dans le panier
  await expect(checkoutPage.cartBadge).toHaveCount(0);
});

Then('la commande est bloquée avec le message {string}', async (message: string) => {
  await expect(checkoutPage.errorMessage).toHaveText(message);
});

Then("je reste sur l'étape {string}", async (stepTitle: string) => {
  await expect(page).toHaveURL(/\/checkout-step-one\.html$/);
  await expect(checkoutPage.title).toHaveText(stepTitle);
});
