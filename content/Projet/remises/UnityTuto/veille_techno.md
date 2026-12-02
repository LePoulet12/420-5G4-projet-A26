+++
title = "Veille technologique"
weight = 1
+++

## Question de recherche

Comment construire une petite carte Unity 3D où un joueur peut heurter un mur, traverser une zone de sortie et retrouver cette sortie quand une salle change de forme ? Cette question relie les deux ateliers. La génération procédurale constitue une extension à expérimenter après la validation du parcours construit à la main.

## Première recherche avec un LLM

Recherche du 2 décembre 2026 avec Codex (famille GPT-6.2, recherche Web active). Les références consultées portent sur Unity 6.0 et ProBuilder 6.0. La version installée dans le futur projet reste à relever.

**Extrait de la demande initiale de l’équipe**

> Notre sujet est comment apprendre Unity: On va faire 2 ateliers: un pour detecter des collisions de joueurs et lautre sur comment creer une carte avec les outils integrer de unity/ essayer de la rendre procedurales.

**Résultat de la recherche assistée.** Utiliser une capsule munie d’un Rigidbody dynamique pour le joueur permet d’étudier deux interactions dans une même scène. Un mur solide illustre le contact physique. Une zone traversable signale l’arrivée du joueur. Pour construire la carte, commencer avec des formes simples dans l’éditeur et envisager ProBuilder pour modifier leur géométrie. Pour expérimenter la génération, conserver l’entrée et la sortie, puis sélectionner une variante de salle à partir d’une graine.

## Audit des affirmations et corpus primaire

| Question à vérifier                           | Ce que précise la source                                                                                                                                                                                                                                                                                       | Intérêt pour le projet                                                                                                               |
| --------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Quand le jeu reçoit-il un contact physique ?  | L’événement fournit un objet `Collision` qui contient des informations sur le contact. Dans le montage retenu, le joueur porte un Rigidbody non cinématique et le mur un collider solide. [API OnCollisionEnter](https://docs.unity3d.com/6000.0/Documentation/ScriptReference/Collider.OnCollisionEnter.html) | Vérifier pourquoi un script reçoit un événement quand le joueur touche le mur.                                                       |
| Comment reconnaître l’entrée dans la sortie ? | `OnTriggerEnter` reçoit le collider qui entre dans la zone. La configuration proposée associe un collider marqué _Is Trigger_ sur la sortie et un Rigidbody sur le joueur. [API OnTriggerEnter](https://docs.unity3d.com/6000.0/Documentation/ScriptReference/Collider.OnTriggerEnter.html)                    | Identifier le joueur et détecter son passage tout en le laissant traverser.                                                          |
| Quel outil permet de dessiner les salles ?    | ProBuilder est un paquet Unity de modélisation de géométrie dans l’éditeur. Sa documentation est versionnée séparément de celle du moteur. [Manuel ProBuilder](https://docs.unity3d.com/Packages/com.unity.probuilder@6.0/manual/index.html)                                                                   | Source pivot pour le second atelier. Vérifier la version du paquet avant de retenir un tutoriel qui montre ses menus.                |
| Que garantit une graine ?                     | `Random.InitState` initialise le générateur pseudo-aléatoire. Une même graine permet de retrouver la séquence dans les mêmes conditions et avec le même ordre de tirage. [API Random.InitState](https://docs.unity3d.com/6000.0/Documentation/ScriptReference/Random.InitState.html)                           | Reproduire une variante qui pose problème. L’alignement des portes et l’accès à la sortie dépendent des règles conçues par l’équipe. |

## Comparaison des méthodes

La synthèse du LLM relie la physique du joueur à la construction de la carte. La lecture directe des références révèle deux détails qui changent le prototype : les deux événements reçoivent des paramètres différents, et le choix d’une graine ne résout pas la connexion des salles. Le manuel ProBuilder couvre la construction de la géométrie ; les fiches de l’API complètent ce manuel pour les interactions et les tirages aléatoires. Aucune des quatre pages consultées ne couvre seule les deux ateliers.

## Suivre les changements

- À chaque changement de version de ProBuilder, consulter le [journal des versions](https://docs.unity3d.com/Packages/com.unity.probuilder@6.0/changelog/CHANGELOG.html) et vérifier si les commandes illustrées dans l’atelier ont changé.
- Chercher les difficultés rencontrées par d’autres utilisateurs sur [Unity Discussions](https://discussions.unity.com/), en précisant le nom du composant et la version de l’éditeur. Confirmer les solutions proposées dans une scène minimale.
- Suivre les exemples de génération de cartes de [Sebastian Lague](https://www.youtube.com/@SebastianLague) pour repérer des idées d’algorithmes. Vérifier séparément la compatibilité du code avec le projet de l’équipe.

## Vérifications à faire dans Unity

1. Noter la version exacte de l’éditeur et, si utilisé, du paquet ProBuilder.
2. Tester le même joueur contre un mur puis dans une zone de sortie. Consigner le composant modifié et l’événement observé.
3. Tester deux fois une même graine, puis une graine différente. Comparer la salle choisie et parcourir la carte jusqu’à la sortie. Une graine différente peut sélectionner la même salle si le nombre de variantes est faible.
