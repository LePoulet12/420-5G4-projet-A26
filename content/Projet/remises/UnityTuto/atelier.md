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

### Étape 1 — Construire une première rangée

1. Créez deux cubes à partir de **GameObject → 3D Object → Cube**. Réglez leur échelle sur `(2, 0.2, 2)`. Placez la dalle gauche en `(-1, 4, 0)` et la dalle droite en `(1, 4, 0)`.
2. Nommez-les `VitreGauche` et `VitreDroite`. Sur la gauche, gardez le **Box Collider** activé et **Is Trigger** décoché. Sur la droite, décochez le composant **Box Collider** en entier. Laissez le **Mesh Renderer** activé sur les deux dalles.
3. Placez un cube de récupération sous le pont, par exemple à `(0, -0.5, 9)` avec l’échelle `(10, 1, 26)`. Il récupérera la capsule après sa chute et rendra le résultat visible.

### Étape 2 — Comparer les deux vitres

1. Créez une capsule de test. Gardez son **Capsule Collider** et ajoutez un **Rigidbody**. Activez **Use Gravity**, laissez **Is Kinematic** décoché et bloquez les rotations sur les trois axes pour que la capsule reste debout.
2. Placez la capsule à `(-1, 6, 0)` et cliquez sur **Play**. Elle doit s’arrêter sur la dalle gauche.
3. Sortez du mode Play. Placez la capsule à `(1, 6, 0)` et relancez. Elle doit traverser la dalle droite, encore visible, et tomber sur le plancher de récupération.

### Étape 3 — Terminer le pont à la main

- Dupliquez la rangée jusqu’à obtenir dix rangées. Gardez les mêmes positions en X et Y et espacez les centres de 2 unités sur Z. Les rangées occupent les positions Z de 0 à 18.
- Pour certaines rangées, inversez le côté solide. Vérifiez qu’il reste exactement une dalle solide et une dalle traversable par rangée. Utilisez le même matériau sur les deux côtés si vous voulez cacher le chemin.
- Ajoutez une plateforme de départ et une plateforme d’arrivée avec des cubes solides à `(0, 4, -2)` et `(0, 4, 20)`, chacune d’échelle `(4, 0.2, 2)`.
- Avec un personnage contrôlable, traversez le pont en changeant de côté selon les rangées. Avec la capsule de test, vérifiez les rangées en la plaçant au-dessus d’une dalle à la fois, en dehors du mode Play.

**Exercice.** Avant de lancer une rangée, prédisez le résultat pour chaque côté. Expliquez pourquoi l’apparence des dalles reste la même lorsque vous désactivez un Box Collider.

## Atelier 2 — Générer le pont à partir de deux modules

### Étape 1 — Créer les prefabs

1. Enregistrez une copie de la scène sous le nom `PontProcedural`. Gardez les plateformes et le plancher de récupération.
2. Créez un objet vide à `(0, 4, 0)` avec rotation nulle et échelle unitaire. Nommez-le `RangeeGaucheSolide`, puis placez deux dalles sous cet objet. Leurs positions **locales** doivent être `(-1, 0, 0)` et `(1, 0, 0)`. Activez le Box Collider à gauche seulement.
3. Faites glisser la rangée dans **Project** pour créer un prefab. Dupliquez l’asset, nommez la copie `RangeeDroiteSolide` et ouvrez-la dans l’éditeur de prefab. Activez son Box Collider à droite seulement. Les deux modules gardent les mêmes dimensions et leur origine au centre de la rangée.
4. Retirez les rangées placées à la main de la scène `PontProcedural`. Le script va créer les dix rangées au lancement.

### Étape 2 — Générer une rangée à la fois

Créez un objet vide nommé `GenerateurPont` à `(0, 4, 0)`, avec rotation nulle et échelle unitaire. Ajoutez-lui le script `GenerateurPont.cs` ci-dessous. Faites glisser les deux prefabs dans les champs correspondants de l’inspecteur.

```csharp
using UnityEngine;

public class GenerateurPont : MonoBehaviour
{
    [SerializeField] private GameObject gaucheSolide;
    [SerializeField] private GameObject droiteSolide;
    [SerializeField] private bool utiliserGraineFixe;
    [SerializeField] private int graine = 42;

    private const int NombreRangees = 10;
    private const float PasRangee = 2f;

    private void Start()
    {
        if (gaucheSolide == null || droiteSolide == null)
        {
            Debug.LogError("Assignez les deux prefabs de rangée.");
            return;
        }

        int graineUtilisee = utiliserGraineFixe
            ? graine
            : Random.Range(0, int.MaxValue);

        var hasard = new System.Random(graineUtilisee);
        Debug.Log($"Graine du pont : {graineUtilisee}");

        for (int i = 0; i < NombreRangees; i++)
        {
            bool choisirGauche = hasard.Next(2) == 0;
            GameObject prefab = choisirGauche ? gaucheSolide : droiteSolide;
            Vector3 position = transform.TransformPoint(0f, 0f, i * PasRangee);

            Instantiate(prefab, position, transform.rotation, transform);

            string cote = choisirGauche ? "gauche" : "droite";
            Debug.Log($"Rangée {i + 1} : dalle solide à {cote}");
        }
    }
}
```

Le script fait un tirage **par rangée**. Comme chaque prefab contient déjà une dalle solide et une dalle traversable, le pont garde dix dalles solides sur vingt. Un tirage séparé pour chaque dalle pourrait créer une rangée sans appui. L’espacement de 2 unités correspond à la profondeur des modules.

### Étape 3 — Vérifier la génération et la rejouabilité

1. Décochez **Utiliser Graine Fixe**, lancez le jeu et notez la graine ainsi que la suite des côtés solides dans la console. Arrêtez et relancez. Comparez les résultats. Deux graines différentes peuvent produire la même disposition.
2. Cochez **Utiliser Graine Fixe** et entrez la graine notée. Lancez deux fois avec la même valeur. Vérifiez que la console donne la même suite et que les dalles solides se trouvent aux mêmes endroits.
3. Dans la hiérarchie, vérifiez que `GenerateurPont` a dix enfants en mode Play. Testez une dalle solide et une dalle traversable selon les indications de la console. Avec un personnage contrôlable, vérifiez également qu’il peut rejoindre la plateforme d’arrivée en suivant les dalles solides.

## Corrigé et dépannage

| Vérification | Résultat attendu |
|---|---|
| La capsule tombe sur une dalle solide | Elle reste sur la dalle. Son Rigidbody et les deux colliders sont actifs. |
| La capsule tombe sur une dalle traversable | Elle atteint le plancher de récupération. Le Mesh Renderer de la dalle est actif et son Box Collider est désactivé. |
| Le générateur démarre | Dix rangées apparaissent aux positions Z de 0 à 18, avec un pas de 2 unités et une seule dalle solide par rangée. |
| La graine fixe est réutilisée | La console affiche la même suite de dix côtés, si les prefabs et l’ordre des tirages restent identiques. |

Si la capsule traverse les deux dalles, vérifiez que son propre collider est actif et que le Box Collider de la dalle solide est activé avec **Is Trigger** décoché. Si les deux dalles arrêtent la capsule, vérifiez les réglages du prefab utilisé. Si des dalles apparaissent en double, cherchez une rangée manuelle encore présente dans la scène procédurale.

[Notes de cours sur les collisions et la génération procédurale]({{% relref "notes_de_cours.md" %}})