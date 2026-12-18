# Plan de tests : SauceDemo (Swag Labs)

**Application testée :** https://www.saucedemo.com/ (boutique de démonstration, aucun achat réel, aucune donnée réelle).
**Rédigé avant l'automatisation** : les résultats attendus ci-dessous ont été relevés sur le site, puis
traduits en scénarios Gherkin.

## Pourquoi SauceDemo ?
- Les trois parcours (connexion, panier, commande) sont accessibles et **reproductibles** avec les comptes de démonstration
  affichés sur la page d'accueil ; le panier est stocké dans le navigateur, donc chaque scénario repart d'un état vierge.
- Le site expose des attributs `data-test` sur les éléments importants : des sélecteurs stables pour les Page Objects.
- La commande est fictive : aucun achat réel, aucune action destructive.

## Données de test

| Donnée | Valeur | Remarque |
| --- | --- | --- |
| Compte standard | `standard_user` | compte valide |
| Compte bloqué | `locked_out_user` | compte refusé par le site |
| Mot de passe | variable `SAUCE_PASSWORD` | jamais dans le dépôt : fichier `.env` en local, secret GitHub en CI |
| Mot de passe invalide | `mot_de_passe_faux` | cas négatif |
| Client | Jean / Dupont / 75001 | données fictives |
| Produits | Sauce Labs Backpack ($29.99), Sauce Labs Bike Light ($9.99) | prix affichés par le site |

## Parcours 1 : Connexion (`@parcours-1`, `tests/features/01-connexion.feature`)

**Justification métier :** sans connexion, aucun achat n'est possible ; un compte bloqué ou un mauvais mot de passe ne doit
jamais donner accès à la boutique (sécurité).

| # | Cas | Étapes | Résultat attendu |
| --- | --- | --- | --- |
| 1.1 | Connexion réussie | `standard_user` + bon mot de passe | Redirection vers `/inventory.html`, titre « Products », **6 produits** affichés |
| 1.2 | ❌ Mot de passe incorrect | `standard_user` + `mot_de_passe_faux` | Message exact « Epic sadface: Username and password do not match any user in this service », on reste sur la connexion |
| 1.3 | ❌ Compte verrouillé | `locked_out_user` + bon mot de passe | Message exact « Epic sadface: Sorry, this user has been locked out. », on reste sur la connexion |
| 1.4 | ❌ Identifiant vide | champs vides | Message exact « Epic sadface: Username is required », on reste sur la connexion |

## Parcours 2 : Panier et tri du catalogue (`@parcours-2`, `tests/features/02-panier.feature`)

**Justification métier :** le panier doit refléter exactement les choix du client (produits et prix), sinon il paie autre
chose que ce qu'il veut ; le tri par prix aide le client à trouver un produit dans son budget.

| # | Cas | Étapes | Résultat attendu |
| --- | --- | --- | --- |
| 2.1 | Ajouter deux produits | Ajouter Backpack et Bike Light, ouvrir le panier | Badge « 2 » ; le panier contient **exactement** Backpack $29.99 et Bike Light $9.99 |
| 2.2 | Retirer un produit | Ajouter les deux, ouvrir le panier, retirer Backpack | Badge « 1 » ; le panier ne contient plus que Bike Light $9.99 |
| 2.3 | Tri prix croissant | Trier par « Price (low to high) » | Premier produit « Sauce Labs Onesie » à $7.99, et tous les prix sont croissants |
| 2.4 | Tri nom Z → A | Trier par « Name (Z to A) » | Premier produit « Test.allTheThings() T-Shirt (Red) » à $15.99, et tous les noms sont décroissants |

## Parcours 3 : Commande (`@parcours-3`, `tests/features/03-commande.feature`)

**Justification métier :** c'est le parcours qui rapporte de l'argent : le montant facturé doit être juste et une commande
ne doit pas partir sans informations de livraison complètes.

| # | Cas | Étapes | Résultat attendu |
| --- | --- | --- | --- |
| 3.1 | Commande complète | Backpack au panier, caisse, Jean / Dupont / 75001, valider | Récapitulatif « Item total: $29.99 », « Tax: $2.40 », « Total: $32.39 » ; total = sous-total + taxe ; confirmation « Thank you for your order! » ; panier vidé |
| 3.2 | ❌ Code postal manquant | Jean / Dupont / (vide) | Message exact « Error: Postal Code is required », on reste sur « Checkout: Your Information » |
| 3.3 | ❌ Nom manquant | Jean / (vide) / 75001 | Message exact « Error: Last Name is required », on reste sur « Checkout: Your Information » |

## Hors périmètre
- Comptes `problem_user`, `performance_glitch_user`, `error_user`, `visual_user` (bugs volontaires du site de démo).
- Tests visuels et de performance.
