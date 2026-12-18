import { Given, Then, When } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { getPassword } from '../support/config';
import { inventoryPage, loginPage, page } from '../support/hooks';

// Phrases Gherkin partagées par plusieurs parcours : définies UNE seule fois, ici.

Given('je suis sur la page de connexion', async () => {
  await loginPage.open();
  await expect(loginPage.loginButton).toBeVisible();
});

Given('je suis connecté en tant que {string}', async (username: string) => {
  await loginPage.login(username, getPassword());
  await expect(page).toHaveURL(/\/inventory\.html$/);
});

When("j'ajoute le produit {string} au panier", async (productName: string) => {
  await inventoryPage.addToCart(productName);
  // Le bouton de la carte doit passer à « Remove » : le produit est bien dans le panier.
  // On filtre par nom de bouton : l'image et le titre du produit ont aussi le rôle « button » sur SauceDemo.
  await expect(inventoryPage.productCard(productName).getByRole('button', { name: 'Remove' })).toBeVisible();
});

When("j'ouvre le panier", async () => {
  await inventoryPage.openCart();
  await expect(page).toHaveURL(/\/cart\.html$/);
});

Then('le badge du panier affiche {string}', async (count: string) => {
  await expect(inventoryPage.cartBadge).toHaveText(count);
});
