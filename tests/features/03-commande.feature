# language: fr
@parcours-3
Fonctionnalité: Passer une commande
  En tant que client avec un panier rempli
  Je veux renseigner mes informations et valider ma commande
  Afin d'être livré, en payant le bon montant, et sans pouvoir valider un formulaire incomplet

  Contexte:
    Étant donné que je suis connecté en tant que "standard_user"
    Et j'ajoute le produit "Sauce Labs Backpack" au panier
    Et j'ouvre le panier
    Et je passe à la caisse

  Scénario: Commande complète d'un produit
    Quand je renseigne le prénom "Jean", le nom "Dupont" et le code postal "75001"
    Alors le récapitulatif affiche un sous-total de "$29.99", une taxe de "$2.40" et un total de "$32.39"
    Et le sous-total correspond à la somme des articles
    Et le total est égal au sous-total plus la taxe
    Quand je valide la commande
    Alors la confirmation "Thank you for your order!" est affichée
    Et le panier est vide

  Plan du scénario: Commande bloquée - <cas>
    Quand je renseigne le prénom "<prenom>", le nom "<nom>" et le code postal "<code_postal>"
    Alors la commande est bloquée avec le message "<message>"
    Et je reste sur l'étape "Checkout: Your Information"

    Exemples:
      | cas                  | prenom | nom    | code_postal | message                        |
      | code postal manquant | Jean   | Dupont |             | Error: Postal Code is required |
      | nom manquant         | Jean   |        | 75001       | Error: Last Name is required   |
      | prénom manquant      |        | Dupont | 75001       | Error: First Name is required  |
      
