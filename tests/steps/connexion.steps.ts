import { Then, When } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { getPassword } from '../support/config';
import { inventoryPage, loginPage, page } from '../support/hooks';

/** Traduit le type de mot de passe du scénario en valeur réelle (aucun mot de passe en clair dans le .feature). */
function resolvePassword(kind: string): string {
  switch (kind) {
    case 'valide':
      return getPassword();
    case 'incorrect':
      return 'mot_de_passe_faux';
    case 'vide':
      return '';
    default:
      throw new Error(`Type de mot de passe inconnu : « ${kind} » (attendu : valide, incorrect ou vide)`);
  }
}

When(
  "je me connecte avec l'utilisateur {string} et un mot de passe {string}",
  async (username: string, passwordKind: string) => {
    await loginPage.login(username, resolvePassword(passwordKind));
  }
);

Then('je suis redirigé vers le catalogue des produits', async () => {
  await expect(page).toHaveURL(/\/inventory\.html$/);
  await expect(inventoryPage.title).toHaveText('Products');
});

Then('le catalogue affiche {int} produits', async (count: number) => {
  await expect(inventoryPage.items).toHaveCount(count);
});

Then('la connexion est refusée avec le message {string}', async (message: string) => {
  // Assertion métier : le texte EXACT du message, pas seulement sa présence
  await expect(loginPage.errorMessage).toHaveText(message);
});

Then('je reste sur la page de connexion', async () => {
  await expect(page).not.toHaveURL(/inventory\.html/);
  await expect(loginPage.loginButton).toBeVisible();
});
