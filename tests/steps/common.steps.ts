import { Given } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { getPassword } from '../support/config';
import { loginPage, page } from '../support/hooks';

// Phrases Gherkin partagées par plusieurs parcours : définies UNE seule fois, ici.

Given('je suis sur la page de connexion', async () => {
  await loginPage.open();
  await expect(loginPage.loginButton).toBeVisible();
});

Given('je suis connecté en tant que {string}', async (username: string) => {
  await loginPage.login(username, getPassword());
  await expect(page).toHaveURL(/\/inventory\.html$/);
});
