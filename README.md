# TP Playwright + Cucumber : SauceDemo

Tests automatisés de la boutique de démonstration [SauceDemo](https://www.saucedemo.com/) avec **Playwright** (TypeScript),
le modèle **Page Object** et **Cucumber** (Gherkin en français). La CI **GitHub Actions** lance la suite à chaque push et à
chaque Pull Request, puis publie les rapports.

## Prérequis
- Node.js 20, 22 ou 24 (`node -v`)
- Git

## Installation
```bash
npm ci                                # dépendances
npx playwright install chromium       # navigateur utilisé par les tests
cp .env.example .env                  # Windows : copy .env.example .env
```
Puis ouvrir `.env` et renseigner `SAUCE_PASSWORD` avec le mot de passe affiché sur la page d'accueil de SauceDemo.
Le fichier `.env` est ignoré par Git : **aucun mot de passe n'est commité**.

## Commandes
| Commande | Rôle |
| --- | --- |
| `npm test` (ou `npm run test:bdd`) | lance tous les scénarios Cucumber |
| `npm run test:parcours-1` / `-2` / `-3` | lance un seul parcours (tag `@parcours-N`) |
| `npm run test:headed` | lance les scénarios avec le navigateur visible |
| `npm run typecheck` | vérifie le TypeScript |
| `npm run codegen` | ouvre l'enregistreur Playwright sur SauceDemo |

Rapports générés dans `reports/` (`cucumber-report.html` à ouvrir dans un navigateur, plus JSON et JUnit).
En cas d'échec, une capture d'écran est enregistrée dans `test-results/` et jointe au rapport HTML.

## Arborescence
```
codegen/              brouillons bruts du codegen (non exécutés)
tests/features/       scénarios Gherkin (.feature), un par parcours
tests/steps/          step definitions ; phrases partagées dans common.steps.ts
tests/pages/          Page Objects (LoginPage, InventoryPage, CartPage, CheckoutPage)
tests/support/        hooks.ts (navigateur + Page Objects neufs à chaque scénario), config.ts
scripts/ci-summary.js tableau des scénarios exécutés dans le résumé GitHub Actions
.github/workflows/     CI GitHub Actions
```

## Choix techniques
- **Sélecteurs `data-test`** : posés par les développeurs du site pour les tests, ils ne changent pas quand le style change.
  Les produits sont retrouvés par leur **nom affiché**, pas par leur position.
- **Page Objects créés dans le hook `Before`** et exportés (`export let loginPage`) : chaque scénario reçoit des objets
  neufs et un contexte navigateur vierge (panier vide). Pas d'option `--parallel`, car ces objets sont partagés.
- **Assertions métier** : texte exact des messages d'erreur, contenu exact du panier, montants, ordre de tri recalculé.
  Aucun `waitForTimeout` : les `expect` de Playwright attendent automatiquement.
- **CI** : `secrets.SAUCE_PASSWORD`, rapports envoyés avec `if: ${{ !cancelled() }}` (même si un test échoue).

## CI
Le workflow `.github/workflows/tests.yml` nécessite le secret de dépôt `SAUCE_PASSWORD`
(*Settings → Secrets and variables → Actions → New repository secret*).
Les rapports sont téléchargeables dans l'onglet **Actions**, sur chaque exécution (artefact `rapports-cucumber`).
