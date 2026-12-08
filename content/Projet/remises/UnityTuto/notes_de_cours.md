+++
title = "Notes de cours"
weight = 2
+++

# Unity 3D — Collisions et génération procédurale

## 1. Introduction

Dans un jeu vidéo en 3D, comment le personnage peut-il marcher sur le sol, se faire arrêter par un mur et franchir une porte qui termine le niveau ? À l’écran, ces trois interactions semblent naturelles. Pourtant, pour les programmer, il faut préciser quels objets occupent un espace physique et ce qui doit se produire lorsque le joueur les touche.

**Unity est un moteur de jeu** qui regroupe les outils nécessaires pour créer et exécuter des environnements interactifs en 2D et en 3D. Son éditeur permet entre autres de placer des objets, de régler l’éclairage, de positionner une caméra et de tester le résultat. Les scripts écrits en C# servent à définir les comportements propres au jeu, comme afficher un message lorsque le joueur atteint la sortie.

Pour comprendre l’intérêt de Unity, imaginons qu’on veuille déplacer la sortie d’une salle. Dans l’éditeur, on peut sélectionner la sortie, la déplacer et lancer le jeu pour vérifier si le joueur peut encore l’atteindre. Si la zone de détection et le modèle de la porte sont regroupés sous le même objet, les deux se déplacent ensemble. On peut ainsi modifier la carte sans avoir à réécrire les coordonnées de la sortie dans le code.

Dans ce cours, nous allons nous intéresser à deux questions. Comment détecter les interactions du joueur avec son environnement ? (Comment detecter que le joueur est sur une "mauvaise vitre"). Et comment faire varier/rendre random cet environnement d’une partie à l’autre ? Pour y répondre, nous allons utiliser les collisions 3D et la génération procédurale. Notre exemple sera une petite carte où le joueur devra traverser une salle pour rejoindre la sortie. Cette salle prend comme exemple l'épreuve de la vitre dans la série Squid Game sur netflix. Pour le coté procédurale, se sera des éléments de la carte qui le seront. (Ex: les dalles de vitres)

![Participants sur le pont de verre de Squid Game](../images/squidgame.jpg?width=620px)

*Le pont de verre de Squid Game inspire le premier atelier. Comment détecter la dalle sur laquelle le joueur pose le pied ?*

![Îles et montagnes en blocs dans la fenêtre Infinigen](../images/minecraftprocedurale.png?width=620px)

*Exemple de terrain procédural dans Infinigen. Dans notre parcours, on peut faire varier la position des dalles fragiles à chaque partie.*

## 2. Deux concepts de base

### 2.1. Les collisions en 3D

Dans Unity, une **scène** regroupe les objets qui composent une partie du jeu. Le sol, le joueur et la porte peuvent chacun être représentés par un `GameObject`. On donne un rôle à ces objets en leur ajoutant des composants. Par exemple, le composant `Transform` indique la position, la rotation et l’échelle d’un objet.

![Escalier sélectionné dans Unity avec son composant Mesh Collider dans l’Inspector](../images/unity-mesh-collider.png?width=100%)

*Le composant Mesh Collider définit la forme utilisée pour les collisions avec l’escalier.*

#### Comment Unity détermine-t-il ce que le joueur touche ?

Dans la scène de départ de Unity, le petit robot peut monter un escalier et ramasser des étoiles. Ces deux interactions reposent sur des **colliders**, des formes que le moteur physique utilise pour détecter les contacts et les chevauchements.

Sur la capture, l’escalier sélectionné possède un `Mesh Collider`. Ce composant utilise un maillage pour définir sa forme de collision. L’option **Is Trigger** est décochée sur l’escalier, ce qui lui permet de servir de surface solide sous le robot.

Une étoile, elle, doit pouvoir être traversée. Pour le ramassage, son collider sert de **zone de détection**. Quand le collider du robot entre dans cette zone, Unity transmet le collider entrant au script `Pickup` par la méthode `OnTriggerEnter`.

```csharp
void OnTriggerEnter(Collider other)
{
    if (other.CompareTag("Player"))
    {
        if (particleEffectPrefab != null)
        {
            Instantiate(particleEffectPrefab, transform.position, Quaternion.identity);
        }

        Destroy(gameObject);
    }
}
```

`other.CompareTag("Player")` vérifie l’étiquette de l’objet qui porte le collider entrant. Si l’étiquette correspond, le script crée l’effet de particules à la position de l’étoile, puis retire l’étoile de la scène. Dans ce script, `Update` fait tourner et osciller l’étoile. Le ramassage se déclenche à l’entrée du joueur dans la zone.

![Inspecteur de l’étoile avec le Box Collider et le script Pickup](../images/unity-etoile-inspector.png?width=610px)

*Sur l’étoile, le Box Collider a l’option Is Trigger activée et le script Pickup référence l’effet de particules VFX_FloatUp.*

![Inspecteur du robot avec le tag Player et le Capsule Collider](../images/unity-robot-inspector.png?width=607px)

*Le robot porte le tag Player que le script Pickup vérifie. L’inspecteur montre aussi son Character Controller et son Capsule Collider.*

#### Quel est le rôle du Rigidbody ?

Un `Rigidbody` dynamique permet au moteur physique de calculer le mouvement d’un objet en tenant compte de la gravité, des forces et des contacts. Dans notre exemple, le joueur possède un `Rigidbody` dynamique et un `CapsuleCollider`. Le sol et les murs restent fixes. Un `BoxCollider` suffit donc sur chacun de ces éléments.

Lorsqu’on dépose le joueur au-dessus du sol, la gravité le fait descendre. Au contact du plancher, le moteur empêche la capsule de continuer sa chute. Un script peut aussi recevoir un événement à cet instant. C’est ce qui permettrait, par exemple, de compter les atterrissages du joueur.

#### Comment détecter un passage ?

Pour l'atelier 1, on veut que le joueur puisse traverser certains panneaux de vitres. On active donc l’option **Is Trigger** sur le collider qui occupe l’ouverture. Unity détecte l’entrée dans ce volume tout en permettant au joueur de le traverser. On peut alors déclencher une action, comme faire tomber le joueur.

### 2.2. La génération procédurale

- Quelles parties de la carte le concepteur crée-t-il à la main ? Quelles décisions confie-t-il à un algorithme ?
- Comment une graine permet-elle de reproduire une suite de choix ? Quel effet aurait un tirage supplémentaire avant le choix de la salle ?

## 3. Exemple dans un jeu connu — Minecraft

- **Génération.** Comparer deux mondes Java créés avec la même graine, la même version et les mêmes réglages. Distinguer le terrain initial des constructions ajoutées par un joueur.
- **Collisions.** Examiner la boîte de collision d’un bloc dans la documentation Bedrock. Quelle partie du bloc empêche une entité de passer ?
- **Lien avec le projet.** Comparer les blocs et les salles modulaires comme unités de construction. Préciser les éditions étudiées et distinguer les comportements observés des choix techniques du prototype Unity.

## 4. Mise en œuvre dans Unity avec C#

### 4.1. Détecter les interactions du joueur

Nous allons utiliser une capsule comme joueur et afficher deux messages dans la console de Unity. Le premier indique que le joueur vient de toucher un mur. Le second confirme qu’il a atteint la sortie.

**Animation de la scène (20 secondes).** La capsule tombe d’abord sur le mur, puis traverse la zone de sortie lors d’un second essai. Le message affiché indique quel événement a été déclenché.

{{< video-player src="../../../../fichiers/unity-interactions-joueur.mp4" type="video/mp4" id="unity-interactions-joueur" >}}

#### Préparer la scène

Dans la fenêtre *Hierarchy*, créez les objets suivants à partir du menu *3D Object*. Les cubes et la capsule possèdent déjà un collider adapté à leur forme. Vous pouvez le vérifier dans la fenêtre *Inspector*.

| Objet | Forme | Position (X, Y, Z) | Échelle (X, Y, Z) |
|---|---|---|---|
| Sol | Cube | (0, −0.5, 0) | (12, 1, 12) |
| Joueur | Capsule | (0, 1, 0) | (1, 1, 1) |
| Mur | Cube | (0, 1, 3) | (4, 2, 0.5) |
| Sortie | Cube | (0, 1, 5) | (2, 2, 1) |

Sur le joueur, ajoutez un `Rigidbody`. Activez *Use Gravity*, laissez *Is Kinematic* décoché et bloquez les rotations en X et en Z dans *Constraints* pour garder la capsule debout. Sur la sortie, cochez *Is Trigger* dans le `BoxCollider`. Vous pouvez désactiver son *Mesh Renderer* pour rendre la zone invisible pendant le jeu.

Dans le menu *Tag* de l’inspecteur, utilisez *Add Tag* pour créer les étiquettes `Mur` et `Sortie`. Revenez ensuite sur chaque objet pour lui attribuer la bonne étiquette. Le nom d’un objet et son étiquette se règlent séparément.

#### Réagir aux événements en C#

Créez un script nommé `InteractionsJoueur.cs` et ajoutez-le au joueur.

```csharp
using UnityEngine;

public class InteractionsJoueur : MonoBehaviour
{
    private bool niveauTermine;

    private void OnCollisionEnter(Collision collision)
    {
        if (collision.collider.CompareTag("Mur"))
        {
            Debug.Log("Le joueur a touché le mur.");
        }
    }

    private void OnTriggerEnter(Collider autre)
    {
        if (niveauTermine || !autre.CompareTag("Sortie"))
        {
            return;
        }

        niveauTermine = true;
        Debug.Log("Niveau terminé !");
    }
}
```

Unity appelle `OnCollisionEnter` au début d’un contact physique. Le paramètre `collision` contient des informations sur ce contact, dont le collider de l’autre objet. Comme le joueur touche également le sol, on vérifie l’étiquette avec `CompareTag` pour afficher le message uniquement lorsqu’il touche un mur.

Lorsque le joueur entre dans la zone de sortie, Unity appelle `OnTriggerEnter`. Cette méthode reçoit directement le `Collider` de la zone. La variable `niveauTermine` garde en mémoire la première arrivée. Si le joueur sort de la zone et revient, le message de victoire s’affiche une seule fois pour cette instance du joueur.

#### Vérifier le résultat

Le script gère la détection. Pour tester les deux événements avant d’ajouter les déplacements au clavier, on peut utiliser la gravité. Placez la capsule à la position (0, 4, 3) et lancez la scène. Elle devrait tomber sur le mur et afficher le premier message. Arrêtez la scène, déplacez la capsule à (0, 4, 5) et relancez le jeu. Elle devrait traverser la zone de sortie, afficher le deuxième message et s’arrêter sur le sol.

Avec un personnage déjà contrôlable, replacez-le à (0, 1, 0). Avancez vers le mur, contournez-le par la gauche ou la droite et rejoignez la sortie.

### 4.2. Construire et faire varier la carte

- Comment assembler un niveau à l’échelle du personnage avec ProBuilder et réutiliser une salle sous forme de prefab ?
- Schéma à préparer : entrée fixe → salle A ou B → sortie fixe. Indiquer la position et la largeur des ouvertures.
- Algorithme à illustrer avec le code de l’équipe : vérifier la liste des salles, initialiser la graine avec `Random.InitState`, choisir un indice avec `Random.Range(0, salles.Length)`, puis créer le module avec `Instantiate`.
- Comment vérifier que chaque variante laisse un passage assez large pour la capsule du joueur ?

## 5. Limites et performances

### 5.1. Quel est le coût des collisions ?

Imaginons une salle contenant 100 personnages. Pour savoir si un obstacle se trouve devant eux, chacun lance dix rayons à chaque image. Le jeu effectue alors **1 000 requêtes par image**, soit 60 000 par seconde s’il maintient 60 images par seconde.

Un rayon lancé avec `Physics.Raycast` permet de demander au moteur si un collider se trouve dans une direction donnée. C’est le script qui décide quand effectuer cette requête. Dans l’exemple du mur, Unity appelle plutôt `OnCollisionEnter` lorsque le contact commence. Tant que le joueur reste appuyé contre le même mur sans perdre le contact, cet événement ne se répète pas à chaque image.

#### Pourquoi le nombre d’images par seconde peut-il diminuer ?

Pour afficher 60 images par seconde, le jeu dispose en moyenne de **16,7 millisecondes par image**. Si le temps nécessaire pour produire chaque image atteint 25 millisecondes, la fréquence descend à 40 images par seconde. Le calcul de la physique, les scripts et le rendu peuvent tous contribuer à ce délai.

Le nombre d’objets présents dans la scène donne une indication incomplète du travail à effectuer. Cent caisses immobiles sur le sol et cent caisses qui tombent les unes sur les autres peuvent entraîner des coûts très différents. Dans le deuxième cas, le moteur doit suivre les mouvements et résoudre de nombreux contacts. Les scripts exécutés à chaque nouveau contact peuvent aussi prendre du temps.

**Animation (20 secondes).** Le joueur suit le même trajet avec 100 puis 10 000 raycasts par image. Le second passage simule un temps de calcul par image plus élevé et un mouvement saccadé. Les valeurs affichées sont illustratives. Le Profiler permet de mesurer le coût réel dans votre scène.

{{< video-player src="../../../../fichiers/unity-raycasts-fps.mp4" type="video/mp4" id="unity-raycasts-fps" >}}

#### Comment mesurer et réduire ce coût ?

Le *Profiler* de Unity permet d’observer le temps consacré aux différentes tâches. Pour étudier les rayons, on peut conserver la même carte et la même caméra, puis comparer des essais avec 0, 100, 1 000 et 10 000 requêtes par image. Le premier essai sert de référence. Pour chaque essai, on relève le temps CPU sur plusieurs centaines d’images et on observe les FPS. Il faut éviter d’afficher un message par rayon dans la console, puisque cette opération fausserait la mesure.

Si les requêtes prennent trop de temps, on peut limiter leur portée et sélectionner les catégories d’objets à examiner avec un `LayerMask`. Par exemple, un personnage qui cherche un mur à deux mètres devant lui peut exclure les zones de sortie de sa recherche. On peut aussi répartir les vérifications entre plusieurs images si le jeu tolère un léger délai de réaction.

Pour étudier les contacts physiques séparément, on peut ensuite désactiver les rayons et comparer les deux scènes de caisses. Ces essais permettent de choisir une optimisation en fonction du coût mesuré dans le jeu.

### 5.2. Quelles limites rencontre le générateur ?

- Comment repérer une porte mal alignée, une salle inaccessible ou des variantes trop répétitives ?
- Que permet de reproduire une graine quand une carte pose problème ? Quelles autres informations conserver si le catalogue de salles change ?
- Comment mesurer le temps de création des salles au démarrage ?

## 6. Conclusion

Dans notre projet inspiré du pont de verre de *Squid Game*, le joueur doit rejoindre l’autre côté en sautant de dalle en dalle. Les colliders permettent à Unity de détecter où le joueur atterrit. Le script en C# peut alors vérifier l’état de la dalle. Une dalle solide le supporte, tandis qu’une dalle fragile peut céder sous ses pieds.

La génération procédurale permet de faire varier la position des dalles fragiles d’une partie à l’autre. Le générateur doit conserver au moins un chemin praticable jusqu’à l’autre côté. Une graine permet de rejouer la même configuration pour vérifier le comportement d’une dalle ou reproduire un problème.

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

[Veille technologique]({{% relref "veille_techno.md" %}})