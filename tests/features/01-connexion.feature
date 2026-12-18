# language: fr
@parcours-1
Fonctionnalité: Connexion à la boutique Swag Labs
  En tant que client de la boutique
  Je veux me connecter avec mon compte
  Afin d'accéder au catalogue, tandis que les accès invalides ou bloqués sont refusés

  Contexte:
    Étant donné que je suis sur la page de connexion

  Scénario: Connexion réussie avec un compte standard
    Quand je me connecte avec l'utilisateur "standard_user" et un mot de passe "valide"
    Alors je suis redirigé vers le catalogue des produits
    Et le catalogue affiche 6 produits

  Plan du scénario: Connexion refusée - <cas>
    Quand je me connecte avec l'utilisateur "<utilisateur>" et un mot de passe "<mot_de_passe>"
    Alors la connexion est refusée avec le message "<message>"
    Et je reste sur la page de connexion

    Exemples:
      | cas                    | utilisateur     | mot_de_passe | message                                                                   |
      | mot de passe incorrect | standard_user   | incorrect    | Epic sadface: Username and password do not match any user in this service |
      | compte verrouillé      | locked_out_user | valide       | Epic sadface: Sorry, this user has been locked out.                       |
      | identifiant vide       |                 | vide         | Epic sadface: Username is required                                        |
      | mot de passe vide      | standard_user   | vide         | Epic sadface: Password is required                                        |
      
