import { After, AfterAll, Before, BeforeAll, Status, setDefaultTimeout } from '@cucumber/cucumber';
import { Browser, BrowserContext, Page, chromium } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
import { BASE_URL, HEADED } from './config';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

// Un site distant peut être lent : 30 s maximum par step.
setDefaultTimeout(30_000);

let browser: Browser;
let context: BrowserContext;

// Objets exportés : les steps les importent. Ils sont recréés avant CHAQUE scénario
// (pas de --parallel : ces variables sont partagées par tous les fichiers de steps).
export let page: Page;
export let loginPage: LoginPage;
export let inventoryPage: InventoryPage;
export let cartPage: CartPage;
export let checkoutPage: CheckoutPage;

BeforeAll(async () => {
  browser = await chromium.launch({ headless: !HEADED });
});

Before(async () => {
  // Nouveau contexte = cookies et localStorage vides : le panier repart de zéro à chaque scénario.
  context = await browser.newContext({ baseURL: BASE_URL });
  page = await context.newPage();
  await page.goto('/');

  loginPage = new LoginPage(page);
  inventoryPage = new InventoryPage(page);
  cartPage = new CartPage(page);
  checkoutPage = new CheckoutPage(page);
});

After(async function (scenario) {
  if (scenario.result?.status === Status.FAILED) {
    const dir = 'test-results';
    fs.mkdirSync(dir, { recursive: true });
    const name = scenario.pickle.name.replace(/[^a-z0-9]+/gi, '_').toLowerCase();
    const screenshot = await page.screenshot({ path: path.join(dir, `${name}.png`), fullPage: true });
    // Capture jointe au rapport HTML Cucumber
    this.attach(screenshot, 'image/png');
  }
  await context.close();
});

AfterAll(async () => {
  await browser.close();
});
