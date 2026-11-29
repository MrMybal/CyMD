# CyMD 0.1.8

## Paquetage corrigé — 29 novembre 2026

Les nouveaux installeurs proposent **CyMD**, sans suffixe d’installeur, en conservant leurs dossiers parents et le choix d’un emplacement personnalisé selon ses permissions. Binaires applicatifs, version, identifiant, données et confiance restent inchangés. Les copies existantes gardent leur chemin enregistré ; aucun dossier ni reçu n’est renommé. [Déplacement contrôlé](https://github.com/MrMybal/CyMD/blob/main/docs/cyinstaller.md#emplacement-installation).

Le ZIP source joint et `main` contiennent le paquetage corrigé. Le tag applicatif `v0.1.8` reste celui des binaires validés d’origine.

## Changements

- CyInstaller 0.1.0 : setups Windows x64 et Linux x64 (.run et .deb), avec moteur embarqué et archives portables complètes.
- Mode de vérification GitHub explicite : HTTPS et SHA-256, sans clé de signature ni signature cryptographique de release. Le dépôt de distribution CyMD reste public ; aucun jeton n’est embarqué.
- Les installations et copies portables Windows/Linux utilisent leur propre moteur pour rechercher, télécharger, appliquer, relancer et confirmer les mises à jour. Le menu Aide, les recherches automatiques et les retours arrière passent par le même adaptateur.
- Les copies portables conservent réglages, cache et journaux dans UserData, restent autonomes après déplacement et ne partagent pas leur profil avec une autre copie.
- Documentation CyDoc 0.2.0 complète en français et anglais : navigation par sujets, parcours de lecture, tutoriel illustré, dépannage, schémas accessibles et manuel ZIP hors ligne.

## Téléchargements

| Système | Installation | Portable complet |
| --- | --- | --- |
| Windows x64 | `CyMD-0.1.8-win-x64-setup.exe` | `CyMD-0.1.8-win-x64-portable.zip` |
| Linux x64 | `CyMD-0.1.8-linux-x64-setup.run` · `CyMD-0.1.8-linux-x64.deb` | `CyMD-0.1.8-linux-x64-portable.zip` |

Extrayez tout le ZIP portable, dont `_cyinstall/` et `UserData/`. Les fichiers `-portable-payload.zip` sont destinés à l’updater. La release inclut aussi les payloads installés, les moteurs par plateforme, le manifeste applicatif, `update.json`, `SHA256SUMS.txt`, le plugin, les sources et le manuel hors ligne.

## Mises à jour

La première migration depuis les anciens paquets est manuelle, vers le dossier normal disponible. Si la cible est occupée, sauvegardez les données et utilisez la procédure vérifiée de désinstallation avant le setup ; ne contournez pas ce contrôle par un suffixe. Les installations Windows conservent `%APPDATA%/cymd` ; Linux conserve la configuration XDG. Sauvegardez documents et réglages avant migration. Les anciens portables monofichiers utilisaient le profil partagé : transférez explicitement les réglages utiles vers le nouveau profil portable, sans écrasement aveugle.

Une installation ayant adopté Ed25519 ou une autorité racine refuse une réduction ordinaire de confiance vers GitHub. Les tests locaux 0.1.7 non publiés sont concernés : utilisez une nouvelle installation distincte vérifiée en conservant vos données. Aucune ancienne release publique CyMD ne distribuait ce contrat CyInstaller signé.

Le .deb est distribué sur GitHub ; l’updater vérifie le fichier puis appelle APT pour l’installer localement. Aucun dépôt APT éditeur n’est ajouté. Les demandes d’enregistrement/annulation restent actives. Le retour arrière nécessite une version précédente conservée lors d’une mise à jour.

## Limites

Cette publication a été compilée localement pour Windows/Linux x64. Aucun paquet macOS 0.1.8 n’a été construit ; macOS reste une cible de compilation depuis les sources. Windows n’utilise pas Authenticode. Linux nécessite ses bibliothèques graphiques et une configuration compatible avec le sandbox Electron ; n’en désactivez pas globalement les protections. Les fichiers utilisateur ne sont pas sauvegardés dans le cloud.

## English

**Packaging correction, 29 November 2026:** new installers propose **CyMD**, retaining their parents and allowing another permitted location. Application binaries, version, identity, data and trust are unchanged. Existing copies stay at their recorded paths; no folder or receipt is renamed. See [controlled relocation](https://github.com/MrMybal/CyMD/blob/main/docs/cyinstaller.md#installation-location). The attached source ZIP and `main` contain the corrected packaging; the application tag `v0.1.8` remains on the original validated binaries.

CyMD 0.1.8 integrates the latest CyInstaller 0.1.0 release for Windows/Linux x64 installers and complete portable archives. The explicit GitHub verification mode uses HTTPS and SHA-256, without a private signing key or cryptographic release signature. The distribution repository remains public; no GitHub token is embedded.

Installed and portable copies use their own bundled engine for checks, downloads, replacement, restart, startup confirmation and rollback. Portable settings, cache and logs remain under UserData and move with the complete folder. Different copies keep independent profiles. The English/French CyDoc 0.2.0 manual includes learning paths, an illustrated tutorial, troubleshooting, accessible diagrams and an offline ZIP.

| System | Install | Complete portable archive |
| --- | --- | --- |
| Windows x64 | `CyMD-0.1.8-win-x64-setup.exe` | `CyMD-0.1.8-win-x64-portable.zip` |
| Linux x64 | `CyMD-0.1.8-linux-x64-setup.run` · `CyMD-0.1.8-linux-x64.deb` | `CyMD-0.1.8-linux-x64-portable.zip` |

Extract the entire portable ZIP, including _cyinstall and UserData. The -portable-payload.zip files are updater assets. The release also includes installed payloads, platform engines, the application manifest, update.json, SHA256SUMS.txt, plugin, sources and offline manual.

Legacy packages require a manual first migration into the normal available target. If occupied, back up data and use the verified legacy uninstall procedure before setup; do not add a suffix. Installed Windows settings remain in %APPDATA%/cymd and Linux retains XDG config. Back up documents and settings. Old single-file portable builds used the shared app profile: transfer useful settings explicitly, without blindly replacing a portable profile. Existing Ed25519/root installations cannot downgrade trust through an ordinary update; unpublished 0.1.7 test installations need a separate verified installation and preserved data. No previous public CyMD release distributed that signed CyInstaller contract.

The .deb updater verifies the GitHub package and asks APT to install that local file; no publisher APT repository is added. Save/cancel prompts remain active. Rollback requires a retained previous version from an update. No macOS 0.1.8 package was built locally; macOS remains a source-build target. Windows packages have no Authenticode signature. Linux requires its graphical libraries and compatible Electron sandbox policy. CyMD does not provide cloud backup.
