+++
title = "Notes de cours"
weight = 2
+++

# Unity 3D — Collisions et génération procédurale

## 1. Introduction

- Qu’est-ce qu’un moteur de jeu ? Quels rôles jouent l’éditeur Unity et les scripts C# ?
- Pourquoi choisir Unity pour construire une salle, déplacer un joueur et tester ses interactions dans une même scène ?
- Illustration à préparer : une capture de la scène avec la hiérarchie et les composants du joueur visibles.

## 2. Deux concepts de base

### 2.1. Les collisions en 3D

- Comment une scène organise-t-elle les GameObjects et leurs composants ?
- Quel volume le `Collider` représente-t-il ? Comment le `Rigidbody` permet-il à la physique d’agir sur le joueur ?
- Que doit-il se passer au contact d’un mur solide et au franchissement d’une zone de sortie ?

### 2.2. La génération procédurale

La génération procédurale consiste à créer ou à modifier du contenu automatiquement en suivant des règles définies à l’avance. Dans le deuxième atelier, le but est de changer un élément de la scène au démarrage du jeu. Dans Unity, on peut préparer plusieurs versions d’un élément dans l’éditeur et laisser un script choisir laquelle utiliser. Ainsi, chaque lancement du jeu peut donner un résultat différent ou choisir la même version.

Cette idée peut aussi être utilisée pour changer la salle intermédiaire d’un parcours. Les deux sections fixes du parcours restent au même endroit. Le script choisit une salle parmi plusieurs versions préparées à l’avance. Les ouvertures de chaque salle doivent s’aligner avec celles des sections fixes. Par exemple, on peut déplacer un obstacle pour créer un chemin différent. En jouant, on vérifie que le personnage a assez de place pour contourner l’obstacle et traverser la salle.

Une graine est une valeur de départ qui permet de reproduire les mêmes choix aléatoires. Si on utilise la même graine, les mêmes salles et le même ordre de tirage, le script choisira la même salle. Par contre, si on ajoute un nouveau choix aléatoire, comme la couleur d’un mur avant de choisir la salle, les résultats peuvent changer. Le script utilise alors un nombre différent pour choisir la salle. Pendant les tests, noter la graine permet de retrouver une carte où le personnage est bloqué et de refaire le même parcours pour vérifier si le problème est corrigé.

## 3. Exemple dans un jeu connu — Minecraft

### Génération du monde dans Java Edition

Quand on crée un monde dans Minecraft, le jeu utilise une graine pour créer le terrain. Pour voir à quoi elle sert, on peut créer deux mondes avec la même version de Java Edition, la même graine et les mêmes réglages. En allant aux mêmes coordonnées dans les deux mondes, on devrait retrouver le même terrain, par exemple une colline près d’une rivière. Si on construit une maison sur cette colline dans le premier monde, elle sera seulement présente dans la sauvegarde de ce monde. La graine permet donc de retrouver le même terrain, mais pas les constructions faites par le joueur. [Minecraft Help — retrouver la graine d’un monde Java](https://help.minecraft.net/hc/en-us/articles/34467817926925)

Pour voir ce qui change avec une autre graine, on peut créer un troisième monde en changeant seulement cette valeur. En allant aux mêmes coordonnées, on pourra observer un terrain différent. Cela permet de comparer les terrains créés avec différentes graines.

### Collisions des blocs dans Bedrock Edition

Dans la documentation de Bedrock Edition, le composant minecraft:collision_box permet de définir quelle partie d’un bloc empêche les personnages et les autres éléments de passer à travers. Avec la valeur true, la collision prend toute la place du bloc. Une boîte de collision plus basse peut occuper seulement la moitié du bloc et permettre au personnage de marcher dessus. Avec la valeur false, le personnage peut traverser le bloc, même si celui-ci reste visible. Ce dernier exemple ressemble à ce que nous avons fait dans le premier atelier avec Unity. Sur le pont de verre, certains panneaux permettent au personnage de marcher dessus grâce à leur collider. Par contre, lorsqu’il avance sur un panneau sans collision, il passe à travers et tombe dans le vide.[Microsoft Learn — boîte de collision des blocs](https://learn.microsoft.com/en-us/minecraft/creator/reference/content/blockreference/examples/blockcomponents/minecraftblock_collision_box?view=minecraft-bedrock-stable)

### Lien avec la carte de l’atelier

Dans Minecraft, les blocs servent à construire le terrain. Pour notre deuxième atelier, le script choisit plutôt une salle complète qui a été créée à l’avance dans Unity. La graine permet de retrouver la même salle pour vérifier un problème. Par exemple, si un obstacle empêche le personnage de traverser la salle, on peut relancer le jeu avec la même graine pour retrouver la salle. On peut ensuite déplacer l’obstacle et vérifier si le passage fonctionne correctement.

Le premier atelier permet de comprendre comment les collisions influencent les déplacements du personnage. Le deuxième permet de voir comment ces collisions agissent dans un parcours qui peut changer à chaque lancement du jeu.

## 4. Mise en œuvre dans Unity avec C#

### 4.1. Détecter les interactions du joueur

- Configuration à illustrer dans l’inspecteur : joueur avec capsule et `Rigidbody` dynamique, mur solide et zone de sortie avec `Is Trigger`.
- Extraits du prototype à commenter : `OnCollisionEnter(Collision collision)` pour le contact avec le mur et `OnTriggerEnter(Collider other)` pour l’entrée dans la sortie.
- Comment filtrer les contacts avec le sol et éviter qu’un autre objet valide la sortie ?

### 4.2. Construire et faire varier la carte

#### Construire et aligner les salles

Dans le deuxième atelier, on peut utiliser les cubes déjà disponibles dans Unity pour construire le sol, les murs et les obstacles. On place deux sections fixes dans la scène et on réserve un espace entre elles pour la salle du milieu. Les cubes utilisés pour le sol et les murs gardent leur `BoxCollider`. Cela permet au personnage de marcher sur le sol et de ne pas passer à travers les murs.

Dans cet exemple, la salle mesure 8 unités de large et 10 unités de long. On crée un objet vide dont l’origine se trouve au centre de la première ouverture, à la hauteur du sol. On place ensuite les cubes sous cet objet dans la hiérarchie. En coordonnées locales, la première ouverture se trouve à `(0, 0, 0)` et celle d’en face à `(0, 0, 10)`. Les deux ouvertures ont une largeur libre de 2 unités. On place les sections fixes de façon à ce que leurs sols et leurs ouvertures rejoignent ceux de la salle.

```text
Section fixe → ouverture de 2 unités → salle A ou B → ouverture de 2 unités → section fixe
                z local = 0                            z local = 10
```

On fait glisser l’objet principal de la salle depuis la hiérarchie vers la fenêtre Project pour créer le prefab SalleA. On en fait une copie pour créer SalleB. Dans cette deuxième version, on déplace un obstacle, mais on garde la même position de départ, les mêmes ouvertures et la même hauteur de sol. Enfin, on supprime la salle de la scène pour laisser le script placer automatiquement la version qu’il aura choisie. [Manuel Unity 6.0 — Prefabs](https://docs.unity3d.com/6000.0/Documentation/Manual/Prefabs.html)

#### Choisir une variante au lancement

On crée un objet vide nommé `GenerateurSalle` au point où la salle rejoint la première section fixe. Son axe Z pointe vers l’ouverture opposée. On y ajoute le script suivant, enregistré dans `GenerateurSalle.cs`, puis on glisse les deux prefabs de la fenêtre **Project** dans le champ **Salles** de l’inspecteur.

```csharp
using UnityEngine;

public class GenerateurSalle : MonoBehaviour
{
    // Liste des salles disponibles
    [SerializeField] private GameObject[] salles;

    // Permet de choisir si on utilise toujours la même graine
    [SerializeField] private bool utiliserGraineFixe = true;

    // Valeur de la graine
    [SerializeField] private int graine = 42;

    void Start()
    {
        // Vérifier que des salles ont été ajoutées
        if (salles.Length == 0)
        {
            Debug.LogError("Ajoutez au moins une salle dans l'inspecteur.");
            return;
        }

        // Choisir la graine à utiliser
        int graineUtilisee;

        if (utiliserGraineFixe)
        {
            graineUtilisee = graine;
        }
        else
        {
            graineUtilisee = Random.Range(0, 10000);
        }

        // Initialiser le générateur de nombres aléatoires
        System.Random hasard = new System.Random(graineUtilisee);

        // Choisir une salle au hasard dans la liste
        int numeroSalle = hasard.Next(0, salles.Length);

        // Récupérer la salle choisie
        GameObject salleChoisie = salles[numeroSalle];

        // Placer la salle dans la scène
        Instantiate(salleChoisie, transform.position, transform.rotation);

        // Afficher le résultat dans la console
        Debug.Log("Salle choisie : " + salleChoisie.name);
        Debug.Log("Graine utilisée : " + graineUtilisee);
    }
}
```

Au démarrage du jeu, le script choisit une graine, puis utilise celle-ci pour choisir une salle au hasard dans la liste. `Instantiate` crée une copie de la salle choisie et la place au même endroit et dans la même direction que l’objet `GenerateurSalle`. La console affiche ensuite le nom de la salle choisie et la graine utilisée.

Pour retrouver le même résultat, il faut activer **Utiliser Graine Fixe** et saisir la même graine. Il faut aussi garder les salles dans le même ordre dans la liste. Deux graines différentes peuvent parfois donner la même salle. [Documentation Unity 6.0 — Instantiate](https://docs.unity3d.com/6000.0/Documentation/ScriptReference/Object.Instantiate.html)

#### Vérifier que le parcours reste accessible
Pour tester chaque salle, on peut mettre un seul prefab à la fois dans **Salles**. Avec le personnage de l’atelier, on traverse la salle d’une section fixe à l’autre. On vérifie que le passage est assez large pour le personnage et que le sol est continu aux raccords. Un obstacle trop près d’un mur peut empêcher le personnage de passer, même si les ouvertures sont bien placées.

Après avoir testé chaque salle, on remet les deux prefabs dans la liste et on relance le jeu pour vérifier que le script affiche bien la salle choisie dans la console.

## 5. Limites et performances

### 5.1. Quel est le coût des collisions ?

- Distinguer les contacts que simule le moteur des requêtes explicites comme `Physics.Raycast`. Qui déclenche chaque opération et à quelle fréquence ?
- Mesure à préparer dans le Profiler : conserver la même carte et faire varier le nombre de rayons lancés par image. Relever le temps CPU en millisecondes et les FPS sur la même machine.
- Deuxième essai : garder les requêtes constantes et faire varier le nombre de corps en contact. Comment isoler le coût des scripts appelés lors des collisions ?

### 5.2. Quelles limites rencontre le générateur ?

**Accessibilité du parcours.** Le script de la section 4.2 vérifie que des salles sont ajoutées dans la liste, puis en choisit une au hasard et la place dans la scène. Il faut ensuite vérifier que le joueur peut traverser chaque salle. Une ouverture mal placée, un espace entre deux sols ou un obstacle trop près d’un mur peut empêcher le personnage de passer. Avec deux salles, on peut les tester une à la fois en essayant de passer d’une section fixe à l’autre. Si le personnage reste bloqué, on vérifie les colliders à l’endroit où il s’arrête.

**Variété et reproduction.** Avec deux prefabs, le générateur peut créer deux parcours différents. Il est possible que la même salle soit choisie plusieurs fois de suite, même avec des graines différentes. Pour voir si cela arrive souvent, on peut noter les salles choisies à chaque lancement. Pour vérifier si les parcours sont assez différents, on peut jouer dans les deux salles et comparer les chemins.

Si un test montre que le personnage est bloqué, il faut noter la graine, le nom du prefab et la version du projet. Si on change l'ordre des salles dans la liste, le choix peut être différent. De même, si on modifie un prefab, le parcours peut changer.

**Coût au démarrage.** Le script crée la salle une seule fois, au démarrage du jeu, dans `Start`. Dans Unity, on peut utiliser le Profiler pour enregistrer le lancement du jeu et regarder la première image dans la section **CPU Usage**. On peut aussi ajouter un marqueur autour de `Instantiate` pour mesurer le temps que prend cette action en millisecondes. On peut refaire le test sur le même ordinateur avec la même graine, puis comparer les deux salles. Un ralentissement peut se produire seulement au démarrage du jeu. Il peut donc être difficile à remarquer si on regarde seulement la moyenne des FPS pendant le jeu. [Manuel Unity 6.0 — module CPU Usage](https://docs.unity3d.com/6000.0/Documentation/Manual/ProfilerCPU.html)

## 6. Conclusion

- Que décide le générateur et que vérifie le système de collisions pendant la partie ?
- Quel résultat du prototype montre que le joueur peut atteindre la sortie dans chaque variante ? Quelle limite les mesures ont-elles révélée ?

## 7. Sources de travail

### Unity 6.0 et ProBuilder

- [Manuel Unity](https://docs.unity3d.com/6000.0/Documentation/Manual/index.html) — notions de base et organisation des scènes.
- [OnCollisionEnter](https://docs.unity3d.com/6000.0/Documentation/ScriptReference/Collider.OnCollisionEnter.html) et [OnTriggerEnter](https://docs.unity3d.com/6000.0/Documentation/ScriptReference/Collider.OnTriggerEnter.html) — conditions de détection et paramètres des méthodes.
- [ProBuilder 6.0](https://docs.unity3d.com/Packages/com.unity.probuilder@6.0/manual/index.html) — construction des salles dans l’éditeur.
- [Random.InitState](https://docs.unity3d.com/6000.0/Documentation/ScriptReference/Random.InitState.html), [Random.Range](https://docs.unity3d.com/6000.0/Documentation/ScriptReference/Random.Range.html) et [Object.Instantiate](https://docs.unity3d.com/6000.0/Documentation/ScriptReference/Object.Instantiate.html) — sélection reproductible et création des modules.
- [Performances de la physique](https://docs.unity3d.com/6000.0/Documentation/Manual/physics-performance-issues.html) — interprétation des ralentissements.

### Minecraft

- [Minecraft Help — graines de monde dans Java Edition](https://help.minecraft.net/hc/en-us/articles/34467817926925).
- [Microsoft Learn — composants des blocs dans Bedrock Edition](https://learn.microsoft.com/en-us/minecraft/creator/reference/content/blockreference/examples/blockcomponents/blockcomponentslist) — entrée `minecraft:collision_box`.

[Veille technologique de l’équipe]({{% relref "veille_techno.md" %}})