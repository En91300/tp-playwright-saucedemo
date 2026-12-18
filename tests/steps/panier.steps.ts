import { DataTable, Then, When } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { cartPage, inventoryPage } from '../support/hooks';

const toNumber = (price: string): number => Number(price.replace('$', ''));

When('je retire le produit {string} du panier', async (productName: string) => {
  await cartPage.remove(productName);
});

Then('le panier contient exactement :', async (table: DataTable) => {
  const expected = table.hashes(); // [{ produit, prix }, ...]
  await expect(cartPage.title).toHaveText('Your Cart');
  // Mêmes produits, dans le même ordre, et rien d'autre
  await expect(cartPage.itemNames).toHaveText(expected.map((row) => row.produit));
  await expect(cartPage.itemPrices).toHaveText(expected.map((row) => row.prix));
});

When('je trie le catalogue par {string}', async (optionLabel: string) => {
  await inventoryPage.sortBy(optionLabel);
});

Then('le premier produit affiché est {string} au prix de {string}', async (name: string, price: string) => {
  await expect(inventoryPage.itemNames.first()).toHaveText(name);
  await expect(inventoryPage.itemPrices.first()).toHaveText(price);
});

Then('tout le catalogue respecte le tri {string}', async (optionLabel: string) => {
  const names = await inventoryPage.itemNames.allTextContents();
  const prices = (await inventoryPage.itemPrices.allTextContents()).map(toNumber);

  // On recalcule l'ordre attendu à partir des données affichées, puis on compare
  switch (optionLabel) {
    case 'Name (A to Z)':
      expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b)));
      break;
    case 'Name (Z to A)':
      expect(names).toEqual([...names].sort((a, b) => b.localeCompare(a)));
      break;
    case 'Price (low to high)':
      expect(prices).toEqual([...prices].sort((a, b) => a - b));
      break;
    case 'Price (high to low)':
      expect(prices).toEqual([...prices].sort((a, b) => b - a));
      break;
    default:
      throw new Error(`Tri inconnu : « ${optionLabel} »`);
  }
});
