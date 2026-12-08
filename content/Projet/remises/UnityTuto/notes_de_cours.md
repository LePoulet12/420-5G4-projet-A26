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

- Quelles parties de la carte le concepteur crée-t-il à la main ? Quelles décisions confie-t-il à un algorithme ?
- Comment une graine permet-elle de reproduire une suite de choix ? Quel effet aurait un tirage supplémentaire avant le choix de la salle ?

## 3. Exemple dans un jeu connu — Minecraft

- **Génération.** Comparer deux mondes Java créés avec la même graine, la même version et les mêmes réglages. Distinguer le terrain initial des constructions ajoutées par un joueur.
- **Collisions.** Examiner la boîte de collision d’un bloc dans la documentation Bedrock. Quelle partie du bloc empêche une entité de passer ?
- **Lien avec le projet.** Comparer les blocs et les salles modulaires comme unités de construction. Préciser les éditions étudiées et distinguer les comportements observés des choix techniques du prototype Unity.

## 4. Mise en œuvre dans Unity avec C#

### 4.1. Détecter les interactions du joueur

- Configuration à illustrer dans l’inspecteur : joueur avec capsule et `Rigidbody` dynamique, mur solide et zone de sortie avec `Is Trigger`.
- Extraits du prototype à commenter : `OnCollisionEnter(Collision collision)` pour le contact avec le mur et `OnTriggerEnter(Collider other)` pour l’entrée dans la sortie.
- Comment filtrer les contacts avec le sol et éviter qu’un autre objet valide la sortie ?

### 4.2. Construire et faire varier la carte

- Comment assembler un niveau à l’échelle du personnage avec ProBuilder et réutiliser une salle sous forme de prefab ?
- Schéma à préparer : entrée fixe → salle A ou B → sortie fixe. Indiquer la position et la largeur des ouvertures.
- Algorithme à illustrer avec le code de l’équipe : vérifier la liste des salles, initialiser la graine avec `Random.InitState`, choisir un indice avec `Random.Range(0, salles.Length)`, puis créer le module avec `Instantiate`.
- Comment vérifier que chaque variante laisse un passage assez large pour la capsule du joueur ?

## 5. Limites et performances

### 5.1. Quel est le coût des collisions ?

- Distinguer les contacts que simule le moteur des requêtes explicites comme `Physics.Raycast`. Qui déclenche chaque opération et à quelle fréquence ?
- Mesure à préparer dans le Profiler : conserver la même carte et faire varier le nombre de rayons lancés par image. Relever le temps CPU en millisecondes et les FPS sur la même machine.
- Deuxième essai : garder les requêtes constantes et faire varier le nombre de corps en contact. Comment isoler le coût des scripts appelés lors des collisions ?

### 5.2. Quelles limites rencontre le générateur ?

- Comment repérer une porte mal alignée, une salle inaccessible ou des variantes trop répétitives ?
- Que permet de reproduire une graine quand une carte pose problème ? Quelles autres informations conserver si le catalogue de salles change ?
- Comment mesurer le temps de création des salles au démarrage ?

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