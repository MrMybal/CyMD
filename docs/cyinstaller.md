# CyInstaller integration — CyMD 0.1.8

## English

CyMD keeps the permanent identity `fr.cyberalien.cymd` and distribution repository
`MrMybal/CyMD` (public). Windows/Linux installed and portable builds use the
matching native CyInstaller 0.1.0 engine published on 2026-11-28. Its tag and archive
SHA-256 pins are in `.cyinstaller/engine.json`. Verify a downloaded archive against
that independently reviewed pin before extracting/running it. The engine repository
is private; publisher download credentials are build-only and never enter a payload.
The application repository stays public, so runtime downloads need no token.

The application manifest explicitly uses `signing: {"mode":"github"}`. This means
GitHub HTTPS and SHA-256 checks, not an Ed25519/root or Authenticode signature.
No signing key or external signature verifier is required. Release scripts clear
inherited signing-key variables and pass no key argument. Missing signing.mode
would retain the old Ed25519 behavior and must not be used for this release.

`electron/installation.cjs` validates the local receipt, identity and engine paths.
Installed copies use their absolute installation receipt. Portable copies additionally
require portable_format 1, the same app_id, portable:true and install_dir:".".
Relative config/cache/log paths resolve from that copy's real root; links escaping
it are refused. Storage is configured before Electron sessions/windows and its
single-instance lock. Each portable profile is independent under UserData.
`electron/updates.cjs` calls only that copy's engine for startup, confirm, check and
the update window. Normal save/cancel prompts protect unsaved documents. Relaunch
metadata --cy-updated-from is filtered out of document arguments.

## Build locally

```sh
npm ci
npm test
npm run dist:win       # Windows host
npm run dist:linux     # Linux host or existing WSL
```

Set `CYINSTALLER_CLI` to the verified native engine with its matching UI beside it,
then run `npm run release:cyinstaller` on each native target. Output defaults to
`release/0.1.8/win-x64` or `release/0.1.8/linux-x64`. The full payload is required;
do not manufacture _cyinstall state. `scripts/merge-release.mjs` merges the platform
assets and update.json into a new publish directory and regenerates SHA256SUMS.txt.
After adding the source/plugin/manual archives, regenerate the complete checksums.
Keep every engine, installed payload, setup, portable ZIP, portable payload,
manifest and update.json together. GitHub mode emits no update.json.sig.

The Linux .run and .deb use the same app adapter. The .deb records dpkg ownership
and uses APT to install its verified GitHub .deb update, without a publisher APT
repository. Windows and Linux have complete portable archives; old single-file
Windows portable executables and AppImage are no longer the release format.
macOS remains a source-build target; no 0.1.8 package was built locally.

## Migration and trust

Published 0.1.6 and earlier used legacy packages, not a public CyInstaller trust
policy. The first migration is manual into a separate empty folder. Preserve
Windows %APPDATA%/cymd and Linux XDG config, with external backups of settings and
documents. Legacy Windows portable builds used that shared profile: transfer useful
settings explicitly after closing both copies. Never silently move user data.

Local unpublished 0.1.7 builds used Ed25519. An installation that adopted Ed25519
or root trust must refuse an ordinary downgrade to GitHub mode. This release does
not weaken those checks. Use a separate verified new installation and preserve
external settings/documents. Do not overwrite its trust metadata or run an old
uninstaller automatically. A rollback needs an actual retained previous version.

All production builds and acceptance tests for this publication run locally.
Before pushing/tagging/publishing, record the two workflow states, disable only
those affected workflows, use [skip ci] where supported, then restore their exact
initial states after release verification. No signing workflow is involved.
Keep private tools, acceptance fixtures and scan reports in ignored output folders.

## Français

CyMD conserve `fr.cyberalien.cymd`, son dépôt de distribution public `MrMybal/CyMD`
et ses chemins de réglages installés. Les installations et copies portables
Windows/Linux utilisent le moteur natif CyInstaller 0.1.0 publié le 28 novembre 2026,
avec les empreintes figées dans `.cyinstaller/engine.json`. Vérifiez le SHA-256 de
l’archive avant exécution. Le dépôt du moteur est privé ; les identifiants de
téléchargement de l’éditeur restent réservés à la compilation, hors des livrables.

`signing.mode` vaut explicitement `github` : HTTPS GitHub et SHA-256, sans signature
cryptographique de release, clé privée ni vérificateur externe. Aucune clé n’est
générée et aucun paramètre de clé n’est fourni. L’adaptateur valide le moteur local,
le reçu et le marqueur portable ; les chemins relatifs sont résolus depuis la
racine réelle de chaque copie. Réglages/cache/journaux sont sous UserData avant
l’initialisation d’Electron ; les liens sortant du dossier sont refusés.

Compilez sur chaque système natif avec les commandes ci-dessus, puis définissez
CYINSTALLER_CLI vers son moteur vérifié et lancez release:cyinstaller. Fusionnez les
sorties avec scripts/merge-release.mjs. Publiez les setups .exe/.run/.deb, ZIP
portables complets, payloads installés/portables, moteurs, manifeste, update.json et
SHA256SUMS.txt. Les .deb GitHub vérifiés sont installés par APT local sans ajout
d’un dépôt éditeur. Aucun paquet macOS 0.1.8 n’a été compilé localement.

La première migration des versions publiées est manuelle, vers un dossier vide
distinct, avec sauvegarde externe des documents/réglages. Windows conserve
%APPDATA%/cymd et Linux ses chemins XDG. Les anciens portables Windows monofichiers
utilisaient ce profil partagé : transférez explicitement les réglages utiles, sans
écrasement aveugle. Aucun ancien désinstalleur ni déplacement de données n’est lancé.

Les tests 0.1.7 non publiés utilisaient Ed25519. Une installation ayant adopté cette
politique ou une autorité racine refuse sa réduction vers GitHub par mise à jour
ordinaire. Utilisez une installation distincte vérifiée et conservez les données ;
ne remplacez pas ses métadonnées de confiance. Fermeture normale, annulation de
l’enregistrement, relance --cy-updated-from, startup/confirm et retour arrière sont
conservés. Le retour arrière exige une version précédente réellement retenue.

La publication est locale, sans Actions. Les seuls workflows concernés sont
temporairement désactivés, puis leur état initial est restauré. Les contrôles,
outils privés et fixtures restent hors des livrables dans les dossiers ignorés.
