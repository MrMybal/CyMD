# Changelog

## [0.1.9] - 2026-12-03
<!-- cyinstaller: severity=recommended -->

### Added / Ajouts

- Local rendering of Mermaid and PlantUML diagrams, Graphviz graphs, GeoJSON and TopoJSON maps, and interactive ASCII STL models.
- Rendu local des diagrammes Mermaid et PlantUML, des graphes Graphviz, des cartes GeoJSON et TopoJSON, et des modèles STL ASCII interactifs.
- LaTeX formulas, GitHub callouts and linked footnotes in the rendered views and standalone HTML export.
- Formules LaTeX, encadrés GitHub et notes de bas de page avec liens dans les vues de rendu et l’export HTML autonome.
- A self-contained Markdown document with an example of each rendering extension. HTML exports include a fixed view of each 3D model.
- Un fichier Markdown autonome réunit un exemple de chaque extension de rendu. L’export HTML intègre une vue fixe de chaque modèle 3D.

### Packaging / Paquetage

- Windows and Linux x64 packages use the verified CyInstaller 0.1.1 engine archives.
- Les paquets Windows et Linux x64 utilisent les archives vérifiées du moteur CyInstaller 0.1.1.

## [0.1.8] - 2026-11-28
<!-- cyinstaller: severity=recommended -->

### Changed / Modifications
- Windows and Linux installations and portable copies use their own CyInstaller engine for updates, startup confirmation and rollback.
- Les installations et copies portables Windows et Linux utilisent leur propre moteur CyInstaller pour les mises à jour, la confirmation du démarrage et le retour arrière.
- Explicit GitHub-only verification uses HTTPS and SHA-256; no cryptographic release signature or private signing key is used.
- Le mode GitHub explicite utilise HTTPS et SHA-256, sans signature cryptographique de release ni clé privée.
- Complete portable archives keep settings/cache/logs in UserData and remain autonomous after moving the folder. Linux .run and .deb are distributed on GitHub without adding an APT repository.
- Les archives portables complètes conservent réglages/cache/journaux dans UserData et restent autonomes après déplacement. Les .run et .deb Linux sont distribués sur GitHub sans ajouter de dépôt APT.
- CyDoc 0.2.0 manual: complete English/French learning paths, tutorials, troubleshooting and accessible diagrams.
- Manuel CyDoc 0.2.0 : parcours anglais/français complets, tutoriels, dépannage et schémas accessibles.
- First migration from legacy packages is manual. Existing Ed25519/root installations cannot downgrade trust through an ordinary update; use a separate verified installation and preserve data.
- La première migration des anciens paquets est manuelle. Une installation Ed25519/autorité racine ne peut pas réduire sa confiance par mise à jour ordinaire ; utilisez une installation distincte vérifiée en conservant les données.

## [0.1.7] - 2026-11-26
<!-- cyinstaller: severity=recommended -->

### Changed / Modifications
- CyInstaller manages updates in its Windows installations; Linux, macOS and portable packages use manual downloads.
- CyInstaller gère les mises à jour de ses installations Windows ; Linux, macOS et les paquets portables restent en téléchargement manuel.
- Existing users migrate manually to the official setup in a separate empty folder. Existing settings and documents stay in place.
- Les utilisateurs existants passent manuellement par le setup officiel dans un dossier vide distinct. Réglages et documents restent à leur emplacement.
- Startup confirmation and rollback handoff; unsaved-document prompts are preserved.
- Confirmation du démarrage et relais de retour arrière ; les demandes d’enregistrement sont conservées.

