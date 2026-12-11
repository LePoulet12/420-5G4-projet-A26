+++
title = "Ateliers"
weight = 3
+++

# Construire un pont de verre dans Unity 3D

## Objectifs

Vous allez construire un parcours inspiré du pont de verre de *Squid Game*. À chaque rangée, une dalle soutient le joueur et l’autre le laisse tomber. Dans le premier atelier, vous placez les dalles à la main pour observer le rôle des collisions. Dans le second, un script choisit une des trois cartes prédéfinies et configure les vingt vitres déjà placées.

Prévoyez environ 2 h 30 pour l’ensemble. La durée comprend la prise en main, la construction du pont, le script et les essais. Le téléchargement de Unity peut varier selon la connexion.

## Préparation — Installer Unity et ouvrir une scène 3D

### Installer Unity

La vidéo démarre à 0:25.

<iframe width="720" height="405" style="width: 100%; max-width: 720px; aspect-ratio: 16 / 9; height: auto;" src="https://www.youtube-nocookie.com/embed/A4v4OdRun8Y?start=25" title="Installer Unity" loading="lazy" allowfullscreen></iframe>

[Ouvrir la vidéo sur YouTube à 0:25](https://youtu.be/A4v4OdRun8Y?t=25)

### Préparer la scène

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

4. Dupliquez la paire jusqu’à obtenir dix rangées de deux vitres. Nommez les copies de `G_Vitre2` et `D_Vitre2` jusqu’à `G_Vitre10` et `D_Vitre10`. Espacez les centres des rangées de 2 unités sur Z, de 0 à 18. Ajoutez deux plateformes solides de taille `(4, 0.2, 2)`, au départ `(0, 4, -2)` et à l’arrivée `(0, 4, 20)`.

### Étape 2 — Tester les vitres et les rendre traversables

1. Pour reprendre le robot déjà configuré, ouvrez le projet de démonstration et utilisez le prefab du joueur dans votre scène. Vérifiez que l’objet qui porte le collider détecté par les vitres a le tag `Player`. Le dossier TimmyRobot contient les ressources du modèle. [Ressources de TimmyRobot](https://github.com/LePoulet12/DemoUnity/tree/main/Assets/SourceFiles/TimmyRobot)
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

## Atelier 2 — Générer le pont à partir de cartes prédéfinies

### Étape 1 — Configurer le comportement des vitres

Enregistrez une copie de la scène sous le nom `PontProcedural`. Remplacez le contenu de `NewBehaviourScript.cs` par le code ci-dessous. Vérifiez que le composant est présent sur les vingt vitres.

```csharp
using UnityEngine;

public class NewBehaviourScript : MonoBehaviour
{
    [SerializeField] private BoxCollider colliderSolide;

    public bool traversable = false;

    private void OnTriggerEnter(Collider other)
    {
        if (other.CompareTag("Player") && traversable)
        {
            colliderSolide.enabled = false;
        }
    }

    public void ConfigurerVitre(bool peutTraverser)
    {
        traversable = peutTraverser;
        colliderSolide.enabled = true;
    }
}
```

Pour chaque vitre :

1. Sélectionnez la vitre dans la hiérarchie.

2. Repérez le composant NewBehaviourScript dans l'inspecteur.

3. Faites glisser le Box Collider solide de la vitre dans le champ Collider Solide.

4. Laissez la variable Traversable décochée. Le générateur modifiera cette valeur au lancement du jeu.

5. Répétez ces étapes pour les 20 vitres.

![Inspecteur Unity de D_Vitre1 avec le champ Collider Solide renseigné et Traversable décoché](../images/unity-vitre-inspector.png)

La variable traversable détermine si le joueur peut traverser la vitre.

La méthode OnTriggerEnter() est appelée lorsque le joueur entre dans la zone de détection de la vitre.

- Si traversable est true, le collider solide est désactivé et le joueur traverse la vitre.

- Si traversable est false, le collider solide reste activé et le joueur peut rester sur la vitre.

La méthode ConfigurerVitre() reçoit une valeur booléenne (true ou false) provenant du générateur. Elle modifie la variable traversable et réactive le collider solide pour remettre la vitre dans son état initial.

Les vitres restent visibles, puisque le script modifie uniquement leur collider et non leur apparence.

### Étape 2 — Créer les cartes prédéfinies

Créez un objet vide nommé `GenerateurMap` dans la hiérarchie. Créez ensuite un script nommé `GenerationMap.cs` et ajoutez-le à cet objet.

```csharp
using UnityEngine;

public class GenerationMap : MonoBehaviour
{
    public NewBehaviourScript[] vitresGauche;
    public NewBehaviourScript[] vitresDroite;

    private int[,] maps =
    {
        // Map 1
        { 0, 1, 0, 0, 1, 0, 1, 0, 0, 1 },

        // Map 2
        { 1, 0, 1, 0, 0, 1, 0, 1, 0, 0 },

        // Map 3
        { 0, 0, 1, 1, 0, 0, 1, 1, 0, 1 }
    };

    private void Start()
    {
        GenererMap();
    }

    public void GenererMap()
    {
        int map = Random.Range(0, maps.GetLength(0));

        Debug.Log("Map sélectionnée : " + (map + 1));

        for (int i = 0; i < 10; i++)
        {
            vitresGauche[i].ConfigurerVitre(maps[map, i] == 0);
            vitresDroite[i].ConfigurerVitre(maps[map, i] == 1);
        }
    }
}
```

Le tableau à deux dimensions maps contient trois cartes prédéfinies. Chaque ligne du tableau représente une carte complète et chaque valeur représente une rangée de deux vitres.

| Valeur | Vitre gauche | Vitre droite |
| --- | --- | --- |
| `0` | Traversable | Solide |
| `1` | Solide | Traversable |

La méthode Random.Range() sélectionne aléatoirement une des trois maps au lancement du jeu.

La boucle for parcourt les dix rangées et configure les deux vitres de chaque rangée. Cette méthode garantit qu'il y a toujours une vitre solide et une vitre traversable par rangée.

Le script réutilise les vitres déjà présentes dans la scène et modifie leur comportement.

### Étape 3 — Associer les vitres au générateur

1. Sélectionnez l'objet GenerateurMap dans la hiérarchie.
2. Dans l'inspecteur, donnez une taille de 10 au tableau Vitres Gauche.
3. Faites glisser les vitres G_Vitre1 à G_Vitre10 dans le tableau, en respectant leur ordre.
4. Donnez une taille de 10 au tableau Vitres Droite.
5. Faites glisser les vitres D_Vitre1 à D_Vitre10 dans le tableau, en respectant leur ordre.
6. Vérifiez que toutes les vitres sont correctement associées et sauvegardez la scène.

Chaque vitre doit posséder le composant NewBehaviourScript pour être ajoutée au tableau.

![Inspecteur Unity du générateur avec les dix vitres de gauche et les dix vitres de droite associées dans l’ordre](../images/unity-generation-map-inspector.png)

### Étape 4 — Tester les cartes générées

1. Lancez le jeu et vérifiez dans la console quelle carte a été sélectionnée.
2. Sélectionnez les vitres d'une même rangée dans la hiérarchie. Vérifiez que la variable Traversable est cochée pour une seule des deux vitres.
3. Testez une vitre solide. Le joueur doit pouvoir rester dessus.
4. Testez une vitre traversable. Le joueur doit traverser la vitre et tomber.
5. Arrêtez et relancez le jeu plusieurs fois. Vérifiez que le générateur peut sélectionner différentes cartes.
6. Essayez de rejoindre la plateforme d'arrivée en utilisant uniquement les vitres solides.

Il est possible que la même carte soit sélectionnée deux fois de suite, puisque la sélection est aléatoire.

### Exercice bonus — Générer un arbre procédural

Ajoutez un arbre décoratif près de la plateforme de départ. Le pont sélectionne une carte parmi trois dispositions prédéfinies. L’arbre, lui, est construit au lancement à partir de paramètres tirés par le script. Sa graine détermine la hauteur du tronc, le nombre et la forme des branches ainsi que les teintes du feuillage.

**Animation (20 secondes).** Les deux premiers lancements reprennent la graine 42 et donnent le même arbre. Au troisième lancement, la graine 17 illustre une variation des branches, de la hauteur et des teintes.

{{< video-player src="../../../../fichiers/unity-arbre-graines.mp4" type="video/mp4" id="unity-arbre-graines" >}}

#### Mettre en place le générateur

1. Dans la scène du pont, créez un objet vide nommé `Arbre` et placez son origine au niveau du sol, à côté de la plateforme. Gardez son échelle à `(1, 1, 1)`.
2. Créez le fichier `Assets/ArbreProcedural.cs`, collez le code ci-dessous et ajoutez le composant **Arbre Procedural** à l’objet `Arbre`.

```csharp
using UnityEngine;

public class ArbreProcedural : MonoBehaviour
{
    [SerializeField] private bool utiliserGraineFixe = true;
    [SerializeField] private int graine = 42;
    [SerializeField] private Color bois = new Color(0.38f, 0.22f, 0.11f);
    [SerializeField] private Color feuillesFoncees = new Color(0.12f, 0.35f, 0.15f);
    [SerializeField] private Color feuillesClaires = new Color(0.48f, 0.72f, 0.23f);

    private void Start()
    {
        int graineUtilisee = utiliserGraineFixe
            ? graine
            : Random.Range(0, int.MaxValue);

        var hasard = new System.Random(graineUtilisee);
        Debug.Log($"Graine de l’arbre : {graineUtilisee}");

        float hauteur = Tirer(hasard, 3f, 5f);
        float diametre = Tirer(hasard, 0.35f, 0.65f);
        int nombreBranches = hasard.Next(4, 9);
        float angleInitial = Tirer(hasard, 0f, 360f);

        CreerSegment(Vector3.zero, Vector3.up * hauteur, diametre);

        for (int i = 0; i < nombreBranches; i++)
        {
            float niveau = Mathf.Lerp(0.45f, 0.9f, i / (nombreBranches - 1f));
            Vector3 depart = Vector3.up * (hauteur * niveau);

            float angle = angleInitial + i * 137.5f + Tirer(hasard, -20f, 20f);
            Vector3 direction = Quaternion.Euler(0f, angle, 0f) * Vector3.forward;
            float longueur = Tirer(hasard, 0.7f, 1.6f);
            float montee = Tirer(hasard, 0.35f, 0.9f);
            Vector3 bout = depart + direction * longueur + Vector3.up * montee;

            CreerSegment(depart, bout, diametre * 0.35f);
            CreerFeuillage(bout, hasard);
        }

        CreerFeuillage(Vector3.up * hauteur, hasard);
    }

    private void CreerSegment(Vector3 depart, Vector3 arrivee, float diametre)
    {
        GameObject segment = CreerForme(PrimitiveType.Cylinder, bois);
        Vector3 direction = arrivee - depart;

        segment.transform.localPosition = (depart + arrivee) / 2f;
        segment.transform.localRotation = Quaternion.FromToRotation(Vector3.up, direction);
        segment.transform.localScale = new Vector3(diametre, direction.magnitude / 2f, diametre);
    }

    private void CreerFeuillage(Vector3 position, System.Random hasard)
    {
        float taille = Tirer(hasard, 0.8f, 1.5f);
        Color teinte = Color.Lerp(feuillesFoncees, feuillesClaires, (float)hasard.NextDouble());

        GameObject feuillage = CreerForme(PrimitiveType.Sphere, teinte);
        feuillage.transform.localPosition = position;
        feuillage.transform.localScale = new Vector3(taille, taille * 0.8f, taille);
    }

    private GameObject CreerForme(PrimitiveType forme, Color couleur)
    {
        GameObject objet = GameObject.CreatePrimitive(forme);
        objet.transform.SetParent(transform, false);
        objet.GetComponent<Collider>().enabled = false;

        var proprietes = new MaterialPropertyBlock();
        proprietes.SetColor("_BaseColor", couleur); // URP
        proprietes.SetColor("_Color", couleur);     // Matériau Standard
        objet.GetComponent<Renderer>().SetPropertyBlock(proprietes);

        return objet;
    }

    private static float Tirer(System.Random hasard, float min, float max)
    {
        return Mathf.Lerp(min, max, (float)hasard.NextDouble());
    }
}
```

Le script utilise des cylindres pour le tronc et les branches, puis des sphères pour les touffes de feuilles. Chaque branche part du tronc et reçoit une longueur, une inclinaison et une orientation. Les colliders des formes sont désactivés pour que l’arbre reste décoratif.

#### Tester dans Unity

1. Cochez **Utiliser Graine Fixe** et laissez la graine à `42`. Cliquez sur **Play**. Dans la **Hierarchy**, développez l’objet `Arbre` et observez le résultat dans la vue **Scene**.
2. Arrêtez puis relancez le jeu avec la même graine et les mêmes couleurs dans l’Inspector. L’arbre doit retrouver la même forme et les mêmes teintes.
3. Quittez le mode **Play**, changez la graine et relancez. Comparez la hauteur du tronc, la disposition des branches et les teintes du feuillage.
4. Décochez **Utiliser Graine Fixe** et relancez. Recopiez la graine affichée dans la **Console**, puis remettez-la en graine fixe. Vérifiez que l’arbre obtenu se reproduit.

## Corrigé et dépannage

| Vérification | Résultat attendu |
| --- | --- |
| Le joueur arrive sur une vitre solide | Son collider solide reste activé et le joueur reste sur la vitre. |
| Le joueur arrive sur une vitre traversable | Son collider solide se désactive et le joueur tombe. |
| Le générateur démarre | La console affiche le numéro de la carte sélectionnée. |
| Les dix rangées sont configurées | Chaque rangée possède une vitre solide et une vitre traversable. |
| Le jeu est relancé | Le générateur effectue un nouveau tirage. |
| Un collider solide se désactive | La vitre reste visible. |

- **Le joueur traverse les deux vitres.** Vérifiez les valeurs de la variable traversable et les Box Colliders.

- **Les deux vitres restent solides.** Vérifiez que le personnage possède le tag Player, que les colliders de détection sont activés avec Is Trigger coché et que les conditions nécessaires au déclenchement de OnTriggerEnter() sont respectées, notamment la présence d'un Rigidbody sur au moins un des objets concernés.

- **La console affiche `NullReferenceException`.** Vérifiez que les 20 vitres sont correctement associées aux deux tableaux du générateur et que chaque vitre possède un Box Collider solide.

- **L’inspecteur affiche `Type mismatch`.** Retirez la référence incorrecte et associez de nouveau la vitre contenant le script NewBehaviourScript.

[Dépôt GitHub du projet de démonstration](https://github.com/LePoulet12/DemoUnity)
