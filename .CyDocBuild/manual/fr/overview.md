---
id: overview
title: Bienvenue dans CyMD
description: Créez votre première note et repérez les commandes essentielles.
section: Pour commencer
order: 0
previous:
next: example
sourceRevision: 5
---

CyMD est un bloc-notes Markdown pour vos notes, votre documentation et vos documents illustrés. L’application fonctionne sous Windows, macOS et Linux. La version navigateur partage l’éditeur, avec des [limites sur les fichiers et le réseau](doc:troubleshooting#browser).

## Votre premier document {#getting-started}
Il vous faut un éditeur CyMD ouvert ; aucun compte n’est nécessaire. Ce parcours permet de créer, d’enregistrer et de rouvrir une note.

```steps
{"items":[{"title":"Commencer une note","body":"Choisissez **Nouveau** ou appuyez sur **Ctrl+N** (**Cmd+N** sur macOS).","result":"Un document vide s’ouvre dans un nouvel onglet."},{"title":"Écrire et mettre en forme","body":"Écrivez un titre et choisissez Titre 1 dans le menu des titres. Ajoutez un paragraphe, sélectionnez un mot et appuyez sur **Ctrl+B**. Ajoutez une liste de tâches avec la barre d’outils.","result":"**Live** affiche le titre, le gras et les cases à cocher sans les balises Markdown.","troubleshooting":"Pour voir ou corriger la syntaxe, passez en [Brut](doc:editing#raw)."},{"title":"Enregistrer une copie locale","body":"Appuyez sur **Ctrl+S**, choisissez un dossier et un nom, puis **.md** pour le texte simple ou **.cymd** pour réunir texte et images.","result":"L’onglet porte le nom du fichier enregistré et n’indique plus de modifications non enregistrées.","troubleshooting":"Si l’enregistrement n’est pas confirmé, gardez l’onglet ouvert et consultez l’[aide à l’enregistrement](doc:troubleshooting#saving)."},{"title":"Vérifier avant de partager","body":"Fermez l’onglet enregistré, rouvrez le fichier avec **Ctrl+O**, puis passez en **Lecture** avec **Ctrl+4**.","result":"Votre texte est présent. Un .cymd contient aussi les images ajoutées."}]}
```

```diagram
{"type":"flow","title":"Écrire, enregistrer, partager","nodes":[{"id":"n0","label":"Écrire ses notes","x":0,"y":20,"width":210},{"id":"n1","label":"Enregistrer .md ou .cymd","x":270,"y":20,"width":210},{"id":"n2","label":"Ouvrir et partager","x":540,"y":20,"width":210}],"edges":[{"from":"n0","to":"n1"},{"from":"n1","to":"n2"}],"description":"Créez une note, enregistrez-la sur votre appareil, puis rouvrez-la avant de la partager."}
```

## Se repérer dans l’interface {#interface}
La première ligne contient les onglets. La barre d’outils regroupe les fichiers et la mise en forme, puis la langue, les numéros de ligne, les vues et le bouton de documentation. La barre du bas indique la position du curseur, le nombre de mots et l’encodage.

```image
{"id":"interface","src":"assets/cymd-live-fr.jpg","alt":"Éditeur Live : onglets, barre d’outils, liste de tâches et barre d’état.","controls":"minimal"}
```
Les captures présentent l’éditeur actuel avec un document de démonstration. Utilisez les commandes de l’image pour zoomer. L’agrandissement reste dans cette fenêtre ; **Échap** rétablit sa taille.

## Utiliser ce manuel {#help}
Ouvrez **Aide → Documentation CyMD**, le bouton en forme de livre ou **F1**. **Maj+F1** ouvre la section de la vue actuelle. Dans l’application de bureau, les pages, images et schémas sont installés localement et fonctionnent sans Internet.
À l’ouverture de l’aide, la langue suit celle du logiciel. Le lecteur permet de basculer entre français et anglais. Les deux éditions contiennent les mêmes pages.

Utilisez la recherche en haut, ou **Ctrl+K** (**Cmd+K** sur macOS). Les résultats peuvent ouvrir directement la section correspondante. Filtrez par type de contenu ou langage du code ; effacez les filtres si une page semble manquer. Parcourez les rubriques et sous-pages ou suivez les liens ci-dessous. Les positions de lecture sont conservées lors de la navigation dans la session. L’icône **Mon espace** ouvre les favoris et les notes. Ils utilisent le stockage local du navigateur lorsqu’il est disponible ; exportez-les depuis Mon espace avant de changer d’appareil ou d’effacer ce stockage. Le manuel possède sa propre préférence de thème.
Commencez par le [tutoriel de note illustrée](doc:example#tutorial), puis suivez **Suivant** vers la rédaction, les fichiers et les médias. L’arborescence permet d’accéder directement à une tâche.

- [Installer ou mettre à jour CyMD](doc:installation)
- [Écrire et sélectionner le texte](doc:editing#live)
- [Choisir un format de fichier](doc:documents#formats)
- [Insérer une image](doc:media#images)
- [Essayer les exemples](doc:example)
- [Raccourcis clavier](doc:shortcuts)
- [Résoudre un problème](doc:troubleshooting)
- [Intégrer CyMD dans une application hôte](doc:integration)

## Accessibilité {#accessibility}
Utilisez **Tab** pour atteindre les liens et commandes, **Entrée/Espace** pour les activer, et les boutons de zoom nommés de l’image si vous n’utilisez pas de molette. Les commandes restent accessibles au toucher. Chaque schéma propose **Agrandir le schéma** et une alternative textuelle listant ses éléments et connexions. **Échap** ferme l’agrandissement et ramène le focus sur son bouton. Le lecteur propose aussi un thème à contraste élevé. Aucun média ne démarre automatiquement dans ce manuel.
