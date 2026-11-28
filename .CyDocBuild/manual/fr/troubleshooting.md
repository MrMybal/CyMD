---
id: troubleshooting
title: Résoudre un problème
description: Retrouvez les médias manquants et résolvez les problèmes d’enregistrement.
section: Aide et référence
order: 60
previous:
next: license
sourceRevision: 5
---

## Je ne vois pas les balises Markdown {#markers}
**Vérifier :** êtes-vous en Live ? Cette vue masque les balises Markdown, même pendant la sélection.

**Faire :** passez en [Brut ou Côte à côte](doc:editing#raw). Modifiez aussi la structure des tableaux dans ces vues.

**Résultat :** le Markdown littéral est visible et modifiable ; revenir en Live rétablit son rendu.

## Une image manque {#images}
**Vérifier :** en vue Brut, examinez le chemin de l’image. Sur ordinateur, une image de .md doit être dans le dossier du document ou un sous-dossier. Un navigateur hébergé ne peut pas lire librement les fichiers voisins.

**Faire :** remettez l’image à ce chemin relatif. Pour partager un .md, joignez son dossier de médias. Pour emporter une image dans un seul fichier, ajoutez-la dans l’éditeur et utilisez **Enregistrer sous → .cymd**.

**Résultat :** fermez le document enregistré et rouvrez-le ; l’image apparaît. Voir les [formats de fichiers](doc:documents#formats).

## Limites du navigateur {#browser}
**Vérifier :** le navigateur a-t-il enregistré directement ou téléchargé une copie ? L’enregistrement direct dépend du sélecteur de fichiers et de ses permissions ; la copie peut être dans Téléchargements.

**Faire :** retrouvez et rouvrez la copie enregistrée avant de fermer l’éditeur. Utilisez .cymd pour les images intégrées. La sécurité du navigateur (CORS) peut bloquer les nouveaux aperçus ; utilisez l’application de bureau pour accéder aux dossiers locaux ou créer ces aperçus.

**Résultat :** la copie rouverte contient vos dernières modifications. CyMD ne fournit ni stockage serveur ni synchronisation de compte.

## L’enregistrement n’est pas confirmé {#saving}
**Vérifier :** gardez le document ouvert et examinez la boîte d’enregistrement, les permissions de destination et l’espace libre. Un onglet marqué comme modifié contient encore des changements non enregistrés.

**Faire :** terminez ou annulez la boîte de dialogue, puis réessayez, ou utilisez **Enregistrer sous** vers un autre emplacement accessible. Dans une application intégrée, l’hôte doit stocker le fichier et confirmer l’enregistrement ; une erreur ou un délai de 60 secondes laisse le document modifié. Vérifiez l’hôte avant de réessayer.

**Résultat :** le témoin de modification disparaît et le fichier rouvert contient vos changements. Ne fermez pas un document dont l’enregistrement n’est pas confirmé ; une mise à jour respecte aussi les demandes d’enregistrement ou d’annulation.

## La documentation manque {#help}
**Vérifier :** avez-vous extrait tout le ZIP, ou ouvert Documentation.html à l’intérieur de l’archive ? Le lecteur a besoin du dossier DocData voisin.

**Faire :** extrayez le manuel entier dans un dossier, gardez Documentation.html, DocAI.md et DocData ensemble, puis ouvrez Documentation.html. Si des fichiers de l’aide de bureau manquent, réinstallez le paquet complet.

**Résultat :** les deux langues, la recherche, les captures et les schémas fonctionnent sans Internet. Si une recherche est vide, effacez aussi ses filtres de contenu ou de langage.

## Une vidéo ne se lit pas {#video}
**Vérifier :** le fichier vidéo existe-t-il et son codec est-il pris en charge par le navigateur cible ? Un aperçu en ligne nécessite toujours Internet.

**Faire :** rétablissez le fichier ou utilisez une copie encodée dans un format compatible. Changer l’extension ne convertit pas la vidéo ; CyMD ne la transcode pas.

**Résultat :** la vidéo locale se lit sur l’appareil du destinataire. Voir les [limites des médias](doc:media#video).
