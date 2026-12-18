# Journal de projet

## Équipe
Travail réalisé **seul** par Enzo : le trinôme prévu n'était pas complet, j'ai donc pris en charge le socle commun et les
trois parcours, en gardant l'organisation demandée (une branche et une Pull Request par parcours).

## Qui a fait quoi
| Partie | Branche | Réalisé par |
| --- | --- | --- |
| Socle commun (configuration, hooks, CI, PLAN_TESTS.md) | `main` | Enzo |
| Parcours 1 : connexion (dont cas négatifs) | `feature/parcours-1` | Enzo |
| Parcours 2 : panier et tri | `feature/parcours-2` | Enzo |
| Parcours 3 : commande (dont cas négatifs) | `feature/parcours-3` | Enzo |
| Relectures des PR | sur GitHub | Enzo (auto-relecture argumentée, faute de coéquipier) |

## Déroulé (étapes 2 à 4 : à cocher au fur et à mesure)
1. Choix de SauceDemo, relevé sur le site des résultats attendus, rédaction de `PLAN_TESTS.md`.
2. Socle commun poussé sur `main`, première exécution de la CI.
3. Pour chaque parcours : codegen brut (`codegen/`), puis Page Objects, puis `.feature` + steps + assertions.
4. Pull Request par parcours, relecture avec commentaire technique, correction dans la PR, fusion après CI verte.

## Difficultés rencontrées
- **Mot de passe hors du dépôt** : le codegen écrit le mot de passe en clair. Je l'ai remplacé par `process.env.SAUCE_PASSWORD`
  (fichier `.env` en local, secret GitHub en CI) et le `.feature` ne parle que de mot de passe « valide / incorrect / vide ».
- **Sélecteurs fragiles du codegen** : le brouillon clique sur des identifiants comme `add-to-cart-sauce-labs-backpack`.
  Dans les Page Objects, un produit est retrouvé par son nom affiché, ce qui marche pour n'importe quel produit.
- **Assertions vraiment métier** : vérifier le texte exact des erreurs, le contenu exact du panier, les montants
  (total = sous-total + taxe) et l'ordre de tout le catalogue, pas seulement qu'un élément est visible.
- **Conflits sur `hooks.ts`** : chaque parcours ajoute ses Page Objects dans le hook `Before`. J'ai fusionné les PR dans
  l'ordre 1, 2, 3, chaque branche partant de l'état le plus récent.
- **Sélecteur ambigu (strict mode)** : la première exécution sur le vrai site a échoué sur 5 scénarios. Sur SauceDemo,
  l'image et le titre d'un produit ont aussi le rôle « button » : `getByRole('button')` trouvait 3 éléments.
  Correction : `getByRole('button', { name: 'Remove' })`, qui cible le seul bouton voulu.
- **Un seul étudiant pour trois parcours** : charge de travail triple, et pas de relecture croisée possible.

## Usage de l'IA
L'IA (Claude, d'Anthropic) a été utilisée pour : générer le code (Page Objects, steps, workflow), relever les sélecteurs
et les messages du site, exécuter les tests, et rédiger la documentation et les textes de PR.
<!-- Enzo : complète avec ce que TU as fait toi-même (exécution locale, relectures, corrections) avant le rendu. -->
