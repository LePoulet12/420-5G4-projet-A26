+++
title = "Ateliers"
weight = 3
+++

# Construire un pont de verre dans Unity 3D

## Objectifs

Vous allez construire un parcours inspiré du pont de verre de *Squid Game*. À chaque rangée, une dalle soutient le joueur et l’autre le laisse tomber. Dans le premier atelier, vous placez les dalles à la main pour observer le rôle des collisions. Dans le second, vous assemblez dix rangées à partir de deux modules prédéfinis.

Prévoyez environ 2 h 30 pour l’ensemble. La durée comprend la prise en main, la construction du pont, le script et les essais. Le téléchargement de Unity peut varier selon la connexion.

## Préparation — Ouvrir une scène 3D

1. Installez Unity Hub et un éditeur Unity 6 depuis le Hub. Créez un projet 3D ou ouvrez votre projet de départ du cours.
2. Sauvegardez une scène sous le nom `PontManuel`. Pour les essais, utilisez votre personnage déjà contrôlable si vous en avez un. Une capsule avec gravité suffit pour réaliser tous les tests de chute.
3. Gardez la fenêtre **Console** ouverte pour les messages du deuxième atelier. Utilisez la vue **Scene** pendant les tests pour suivre la capsule, même si la caméra de jeu est fixe.

## Atelier 1 — Tester les collisions sur un pont de verre

### Étape 1 — Construire les rangées et configurer les vitres

1. Créez deux cubes via **GameObject → 3D Object → Cube** et réglez leur échelle sur `(2, 0.2, 2)`. Placez `G_Vitre1` en `(-1, 4, 0)` et `D_Vitre1` en `(1, 4, 0)`.
2. Sur chaque vitre, gardez le premier **Box Collider** activé avec **Is Trigger** décoché. Ajoutez un deuxième **Box Collider** et configurez-le comme dans le tableau.

| Composant | Is Trigger | Center Y | Size Y |
|---|---|---:|---:|
| Premier Box Collider (appui) | Décoché | 0 | 1 |
| Deuxième Box Collider (détection) | Coché | 0,5 | 2 |

![Réglages des deux Box Colliders sur une vitre](../images/atelier-box-colliders.png?width=820px)

*Le premier collider soutient le joueur. Le deuxième dépasse au-dessus de la vitre et détecte son arrivée.*

3. Ajoutez un **Rigidbody** sur chaque vitre. Cochez **Is Kinematic** et décochez **Use Gravity** pour garder la vitre en place.

![Rigidbody de la vitre avec Is Kinematic coché et Use Gravity décoché](../images/atelier-rigidbody.png?width=820px)

4. Dupliquez la paire jusqu’à obtenir dix rangées de deux vitres. Nommez les copies de `G_Vitre2` et `D_Vitre2` jusqu’à `G_Vitre10` et `D_Vitre10`.

### Étape 2 — Tester les vitres et les rendre traversables

1. Importez le modèle de joueur fourni et vérifiez que l’objet qui porte son collider a le tag `Player`.
2. Cliquez sur **Play**, puis sautez sur les vitres. À ce stade, les deux côtés doivent soutenir le joueur.

![Bouton Play à gauche des commandes de lecture](../images/atelier-mode-play.png)

3. Sortez du mode **Play**. Créez un fichier `NewBehaviourScript.cs` et ajoutez le code suivant.

```csharp
using UnityEngine;

public class NewBehaviourScript : MonoBehaviour
{
    [SerializeField] private BoxCollider colliderSolide;

    private void OnTriggerEnter(Collider other)
    {
        if (other.CompareTag("Player"))
        {
            colliderSolide.enabled = false;
        }
    }
}
```

4. Ajoutez le script à chaque vitre. Dans l’**Inspector** de chaque vitre, glissez l’en-tête de son premier **Box Collider**, celui dont **Is Trigger** est décoché, dans le champ **Collider Solide** du script.
5. Relancez le jeu et sautez sur les vitres. Lors de ce test, le script rend chaque vitre traversable quand le joueur entre dans sa zone de détection. La vitre reste visible pendant que le joueur tombe.
