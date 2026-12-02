---
id: installation
title: Installation et mises à jour
description: Choisir un paquet et mettre à jour l’application de bureau.
section: Pour commencer
parent: overview
order: 5
previous: overview
next: example
sourceRevision: 7
---

## Choisir un paquet {#packages}

CyMD 0.1.9 propose des paquets Windows x64 et Linux x64. Téléchargez-les dans les [releases GitHub](https://github.com/MrMybal/CyMD/releases/tag/v0.1.9).

| Système | Installation | Portable |
| --- | --- | --- |
| Windows x64 | `CyMD-0.1.9-win-x64-setup.exe` | `CyMD-0.1.9-win-x64-portable.zip` |
| Linux x64 | `CyMD-0.1.9-linux-x64-setup.run` ou `CyMD-0.1.9-linux-x64.deb` | `CyMD-0.1.9-linux-x64-portable.zip` |

Windows : lancez le setup, ou extrayez tout le ZIP portable et démarrez **CyMD.exe**. Linux : rendez le .run exécutable (`chmod +x CyMD-*-setup.run`) puis lancez-le, ou installez le .deb téléchargé avec le gestionnaire de paquets. Pour le ZIP portable, extrayez-le entièrement et lancez **cymd**. Conservez tout le dossier, dont `_cyinstall/`. Linux nécessite les bibliothèques de bureau indiquées par le .deb ; si les espaces de noms utilisateur sont restreints, un administrateur peut devoir configurer une règle Electron/AppArmor ciblée. Ne désactivez pas globalement le sandbox du système.

Aucun paquet macOS 0.1.9 n’a été compilé localement. macOS reste une cible de compilation depuis les sources. Les paquets Windows n’ont pas de signature Authenticode. Android n’est pas pris en charge.

## Mises à jour {#updates}

Les copies installées et portables Windows/Linux utilisent **Aide → Rechercher des mises à jour** et leur propre moteur `_cyinstall/`. La recherche automatique démarre environ 15 secondes après l’initialisation et respecte son intervalle. La fenêtre CyInstaller affiche notes, téléchargement, vérification et installation. **Plus tard** laisse CyMD ouvert. Une installation .deb télécharge un .deb vérifié depuis GitHub et confie son installation locale à APT ; aucun dépôt APT éditeur n’est ajouté.

Cette release utilise explicitement le **mode GitHub** : HTTPS GitHub et contrôles SHA-256, **sans signature cryptographique de release** ni jeton GitHub embarqué. Le dépôt public de l’application fournit les fichiers de mise à jour. Une recherche en échec est une erreur et ne prouve pas que l’application est à jour.

Enregistrez le travail lorsque la fermeture est demandée. Les demandes normales d’enregistrement ou d’annulation restent actives. CyMD confirme le démarrage réussi après mise à jour ; des démarrages non confirmés répétés peuvent proposer un retour arrière. Celui-ci est disponible si une mise à jour réussie a conservé une version précédente. Documents et dossiers de données utilisateur déclarés sont préservés.

Les copies portables placent les réglages dans **UserData/config**, le cache du navigateur dans **UserData/cache** et les journaux dans **UserData/logs**. Déplacez ou sauvegardez le **dossier entier**, dont UserData et _cyinstall. Chaque copie se met à jour indépendamment et conserve ses données. **CyInstallerUpdate** (.exe sous Windows) est l’updater autonome livré. **-portable.zip** est l’archive destinée au premier téléchargement ; **-portable-payload.zip** sert à l’updater.

## Migrer depuis 0.1.6 ou une installation antérieure {#migration}

Les anciens paquets publiés nécessitent une **première migration manuelle**. Enregistrez et fermez l’ancienne copie ; sauvegardez documents et réglages hors des dossiers du programme. Sous Windows, les réglages installés restent dans `%APPDATA%/cymd` ; Linux conserve son emplacement XDG normal. Lancez le setup officiel dans un dossier vide distinct, ou extrayez toute la nouvelle archive portable dans un autre dossier. Les anciens portables Windows monofichiers utilisaient le profil habituel ; copiez explicitement les réglages utiles vers UserData/config après fermeture des deux copies. N’écrasez pas un profil portable existant sans vérification.

Aucun ancien désinstalleur ni effacement automatique des données n’est exécuté. Gardez l’ancienne copie et la sauvegarde jusqu’à validation. Ne laissez pas un ancien désinstalleur supprimer des réglages partagés. N’installez pas un .deb par-dessus le dossier d’un .run.

**Installations CyInstaller Ed25519/autorité racine existantes :** une mise à jour ordinaire ne peut pas réduire leur politique de confiance vers le mode GitHub. Les builds de test locaux 0.1.7 non publiés utilisaient Ed25519. Ils nécessitent une installation GitHub distincte vérifiée, une sauvegarde externe et la conservation des réglages/documents ; cette release ne contourne pas leurs contrôles. Aucune release CyInstaller Ed25519/autorité racine de CyMD n’a été distribuée publiquement avant 0.1.8.

## Navigateur et plugin {#web}

La version navigateur ne nécessite pas d’installation. **Télécharger le manuel hors ligne** enregistre un ZIP : extrayez tout le dossier et ouvrez **Documentation.html** directement. Le plugin inclut le même export. L’aide hébergée reste sous l’URL de l’hôte ; l’application de bureau et le manuel extrait utilisent `file://`, sans serveur.
