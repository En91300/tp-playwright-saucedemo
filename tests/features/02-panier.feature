# language: fr
@parcours-2
Fonctionnalité: Gestion du panier et tri du catalogue
  En tant que client connecté
  Je veux choisir mes produits, trier le catalogue et ajuster mon panier
  Afin de ne commander que ce que je veux, au bon prix

  Contexte:
    Étant donné que je suis connecté en tant que "standard_user"

  Scénario: Ajouter deux produits au panier
    Quand j'ajoute le produit "Sauce Labs Backpack" au panier
    Et j'ajoute le produit "Sauce Labs Bike Light" au panier
    Alors le badge du panier affiche "2"
    Quand j'ouvre le panier
    Alors le panier contient exactement :
      | produit               | prix   |
      | Sauce Labs Backpack   | $29.99 |
      | Sauce Labs Bike Light | $9.99  |

  Scénario: Retirer un produit du panier
    Étant donné que j'ajoute le produit "Sauce Labs Backpack" au panier
    Et j'ajoute le produit "Sauce Labs Bike Light" au panier
    Et j'ouvre le panier
    Quand je retire le produit "Sauce Labs Backpack" du panier
    Alors le badge du panier affiche "1"
    Et le panier contient exactement :
      | produit               | prix  |
      | Sauce Labs Bike Light | $9.99 |

  Plan du scénario: Trier le catalogue - <tri>
    Quand je trie le catalogue par "<tri>"
    Alors le premier produit affiché est "<premier_produit>" au prix de "<prix>"
    Et tout le catalogue respecte le tri "<tri>"

    Exemples:
      | tri                 | premier_produit                   | prix   |
      | Price (low to high) | Sauce Labs Onesie                 | $7.99  |
      | Name (Z to A)       | Test.allTheThings() T-Shirt (Red) | $15.99 |
      | Price (high to low) | Sauce Labs Fleece Jacket          | $49.99 |
      
