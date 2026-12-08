+++
title = "Veille technologique"
weight = 1
+++

## Question de recherche

Comment construire une petite carte Unity 3D où un joueur peut heurter un mur, traverser une zone de
sortie et retrouver cette sortie quand une salle change de forme ? Cette question relie les deux
ateliers. La génération procédurale constitue une extension à expérimenter après la validation du
parcours construit à la main.

## Première recherche avec un LLM

Recherche du 2 décembre 2026 avec Codex (famille GPT-6.2, recherche Web active). Les références
consultées portent sur Unity 6.0 et ProBuilder 6.0. La version installée dans le futur projet reste à
relever.

**Extrait de la demande initiale de l’équipe**

> Notre sujet est comment apprendre Unity: On va faire 2 ateliers: un pour detecter des collisions de
> joueurs et lautre sur comment creer une carte avec les outils integrer de unity/ essayer de la rendre
> procedurales.

**Version du modèle.** La recherche a été faite avec Codex, famille GPT-6.2.

**Résumé de la réponse.**
Le LLM propose une capsule avec un collider et un Rigidbody dynamique pour incarner le joueur. Un mur
solide permet d’observer le contact physique et une zone traversable signale l’arrivée. La carte
commence avec des formes simples. ProBuilder peut ensuite servir à modifier leur géométrie. Pour
l’extension procédurale, le modèle propose de garder l’entrée et la sortie fixes et de choisir une
variante de salle à partir d’une graine.

{{% expand title="Voir la proposition initiale du LLM" %}}
En 3D, je vous proposerais « Créer et tester un niveau 3D à la première personne dans Unity avec ProBuilder ». Vous gardez votre idée de créer une map pour un jeu. Avec ProBuilder, vous pouvez construire le sol, les murs, les plateformes et les rampes directement dans l’éditeur Unity.

Votre map pourrait être une salle d’exploration avec une sortie en hauteur. Le joueur entre au rez-de-chaussée et aperçoit la porte de sortie sur une passerelle. Votre défi consiste à construire un chemin qu’il peut réellement parcourir. Fournissez un personnage à la première personne déjà configuré pour pouvoir consacrer l’atelier à la création du niveau.
{{% /expand %}}

**Discussion.** Cette proposition permet d’utiliser la même scène pour les deux ateliers. Deux
questions guident la vérification de la réponse. Quelles conditions déclenchent chaque événement de
collision ? Comment s’assurer que le joueur peut encore atteindre la sortie après avoir changé de
salle ?

**Sur quoi on s'est mis d'accord**

Atelier 1 : L'épreuve de Squid Games
Atelier 2 : Les vitres aléatoires

## Audit des citations

| Affirmation de la synthèse                                                      | Résultat de la lecture de la source originale                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Le joueur peut détecter le contact avec un mur solide.                          | **Fidèle.** `OnCollisionEnter` reçoit un objet `Collision` qui contient notamment les points de contact. Au moins un des deux colliders doit être associé à un `Rigidbody` non cinématique pour que l’événement soit envoyé. Dans notre scène, c’est celui du joueur. [Documentation Unity 6.0 — OnCollisionEnter](https://docs.unity3d.com/6000.0/Documentation/ScriptReference/Collider.OnCollisionEnter.html)                                               |
| Le joueur peut traverser une zone de sortie qui détecte son arrivée.            | **Fidèle.** Quand les colliders se chevauchent, l’option _Is Trigger_ sur le collider de la sortie permet de détecter le passage. `OnTriggerEnter` reçoit l’autre `Collider`, ce qui permet au script d’identifier le joueur. Dans cette configuration, le `Rigidbody` est sur le joueur. [Documentation Unity 6.0 — OnTriggerEnter](https://docs.unity3d.com/6000.0/Documentation/ScriptReference/Collider.OnTriggerEnter.html)                               |
| ProBuilder sert à construire et à modifier la géométrie de la carte dans Unity. | **Fidèle.** Le manuel confirme que ProBuilder permet de créer, de modifier et de texturer la géométrie dans l’éditeur pour prototyper des niveaux. Il explique aussi comment installer le paquet. La version du paquet et celle de l’éditeur doivent être relevées séparément. [Manuel ProBuilder 6.0](https://docs.unity3d.com/Packages/com.unity.probuilder@6.0/manual/index.html)                                                                           |
| Une graine permet de reproduire le choix d’une variante de salle.               | **Fidèle pour le tirage, extrapolation pour la carte.** `Random.InitState` initialise une séquence pseudo-aléatoire. Avec la même graine, le même code et le même ordre de tirage, on peut reproduire le choix. L’équipe doit aligner les ouvertures et tester chaque variante pour vérifier que la sortie reste accessible. [Documentation Unity 6.0 — Random.InitState](https://docs.unity3d.com/6000.0/Documentation/ScriptReference/Random.InitState.html) |

## Comparaison méthodologique

Le LLM a proposé rapidement un scénario commun aux deux ateliers. La lecture directe de la
documentation versionnée a permis de vérifier ce qu’il faut configurer dans l’inspecteur et le type
reçu par chaque événement. Cette distinction change le code de l’atelier. On lit les données de contact
dans `Collision` pour le mur et on utilise le `Collider` reçu pour identifier le joueur à la sortie.
[OnCollisionEnter](https://docs.unity3d.com/6000.0/Documentation/ScriptReference/Collider.OnCollisionEnter.html) · [OnTriggerEnter](https://docs.unity3d.com/6000.0/Documentation/ScriptReference/Collider.OnTriggerEnter.html)

Une recherche Web directe a aussi mené au dépôt de Sebastian Lague, qui donne accès au code de sa série
sur la génération de terrains Unity par épisode. Ce dépôt montre une application de la génération
procédurale à un terrain. Pour notre carte intérieure, la question à tester est plus précise. Chaque
variante de salle conserve-t-elle un passage de l’entrée à la sortie ? · [Dépôt Procedural Landmass Generation](https://github.com/SebLague/Procedural-Landmass-Generation)

## Source pivot

Le manuel de ProBuilder 6.0 est la source pivot pour l’atelier de création de carte. Il détaille les
outils de géométrie qui permettent de passer des formes simples à une salle modifiable dans l’éditeur.
Les références de l’API Unity complètent ce guide pour les collisions, les zones de déclenchement et la
reproduction des tirages. · [Manuel ProBuilder 6.0](https://docs.unity3d.com/Packages/com.unity.probuilder@6.0/manual/index.html)

## Corpus pour les notes de cours

- **Atelier 1 — Références officielles des événements de physique.** Elles donnent les signatures des
  méthodes et les conditions pour reproduire les deux interactions avec la même capsule.
  [OnCollisionEnter](https://docs.unity3d.com/6000.0/Documentation/ScriptReference/Collider.OnCollisionEnter.html) · [OnTriggerEnter](https://docs.unity3d.com/6000.0/Documentation/ScriptReference/Collider.OnTriggerEnter.html)
- **Atelier 2 — Manuel et journal des versions de ProBuilder.** Le manuel décrit les outils de
  construction de la salle. Le journal aide à vérifier si une différence de menu ou de comportement vient
  de la version du paquet. [Manuel ProBuilder 6.0](https://docs.unity3d.com/Packages/com.unity.probuilder@6.0/manual/index.html) · [Journal des versions](https://docs.unity3d.com/Packages/com.unity.probuilder@6.0/changelog/CHANGELOG.html)
- **Extension procédurale — Référence officielle de `Random.InitState`.** Son exemple d’initialisation
  permet d’expliquer comment retrouver un tirage lors d’un test. L’exercice associé consiste à rejouer
  une même graine, puis à parcourir les variantes pour vérifier l’accès à la sortie. · [Random_InitState](https://docs.unity3d.com/6000.0/Documentation/ScriptReference/Random.InitState.html)

## Veille communautaire

- **Unity Discussions.** Les questions et réponses sur la physique et les outils de l’éditeur aident à
  repérer les problèmes qui reviennent. Pour juger de l’activité de la communauté sur un sujet, on peut
  regarder la date des échanges, les versions citées et la présence d’exemples reproductibles. · [Unity Discussions](https://discussions.unity.com/)
- **Sebastian Lague.** Sa chaîne et le code de sa série sur les terrains permettent de suivre les
  expérimentations d’un développeur indépendant et d’étudier ses choix d’implémentation. · [Chaîne_YouTube](https://www.youtube.com/@SebastianLague) · [Code de la série](https://github.com/SebLague/Procedural-Landmass-Generation)
- **Vidéo intéressante.** Playliste complète qui parle la génération procédurale
  [Vidéo YouTube](https://www.youtube.com/watch?v=WbZpj8WcjN0) · [Site de modèle](https://imgur.com/gallery/low-poly-deal-breaker-N7xBLbg) · [Reddit](https://www.reddit.com/r/Unity3D/)

## Sources

- [Documentation Unity 6.0 — OnCollisionEnter](https://docs.unity3d.com/6000.0/Documentation/ScriptReference/Collider.OnCollisionEnter.html)
- [Documentation Unity 6.0 — OnTriggerEnter](https://docs.unity3d.com/6000.0/Documentation/ScriptReference/Collider.OnTriggerEnter.html)
- [Manuel ProBuilder 6.0](https://docs.unity3d.com/Packages/com.unity.probuilder@6.0/manual/index.html)
- [Documentation Unity 6.0 — Random.InitState](https://docs.unity3d.com/6000.0/Documentation/ScriptReference/Random.InitState.html)
- [Dépôt Procedural Landmass Generation](https://github.com/SebLague/Procedural-Landmass-Generation)
- [Journal des versions](https://docs.unity3d.com/Packages/com.unity.probuilder@6.0/changelog/CHANGELOG.html)
- [Unity Discussions](https://discussions.unity.com/)
- [Chaîne YouTube](https://www.youtube.com/@SebastianLague)
- [Vidéo YouTube](https://www.youtube.com/watch?v=WbZpj8WcjN0)
- [Retour d’expérience](https://imgur.com/gallery/low-poly-deal-breaker-N7xBLbg)
