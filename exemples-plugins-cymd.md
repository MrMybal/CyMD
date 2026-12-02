# Exemples des plugins de rendu de CyMD

Ouvrez ce fichier dans CyMD et choisissez **Côte à côte** (`Ctrl+2`) pour comparer le Markdown et son rendu, ou **Lecture** (`Ctrl+4`) pour lire le résultat. Les exemples fonctionnent hors ligne[^autonome].

## Mermaid

Le diagramme se lit de bas en haut, du brouillon à la publication.

```mermaid
flowchart BT
  accTitle: Étapes de publication
  A["Brouillon"] --> B["Relecture"]
  B --> C["Publication"]
```

## PlantUML

Ce diagramme de séquence montre l’ouverture d’un fichier.

```plantuml
@startuml
title Ouverture d'un document Markdown
actor "Lectrice" as Lectrice
participant "CyMD" as CyMD

Lectrice -> CyMD : Ouvrir le fichier
CyMD --> Lectrice : Afficher le document
@enduml
```

## Graphviz

Le graphe est orienté de gauche à droite. Une flèche revient vers le brouillon pour les corrections.

```graphviz
digraph Publication {
  rankdir=LR;
  node [shape=box, style=rounded];
  Brouillon -> Relecture -> Publication;
  Relecture -> Brouillon [label="Corrections"];
}
```

## GeoJSON

Un tracé relie Paris, Lyon et Marseille. Les trois villes sont repérées par des points.

```geojson
{
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "properties": { "name": "Trajet" },
      "geometry": {
        "type": "LineString",
        "coordinates": [[2.3522, 48.8566], [4.8357, 45.7640], [5.3698, 43.2965]]
      }
    },
    {
      "type": "Feature",
      "properties": { "name": "Villes" },
      "geometry": {
        "type": "MultiPoint",
        "coordinates": [[2.3522, 48.8566], [4.8357, 45.7640], [5.3698, 43.2965]]
      }
    }
  ]
}
```

## TopoJSON

Deux zones fictives autour de Paris réutilisent le même arc pour leur frontière commune.

```topojson
{
  "type": "Topology",
  "objects": {
    "zones": {
      "type": "GeometryCollection",
      "geometries": [
        { "type": "Polygon", "properties": { "name": "Ouest" }, "arcs": [[0, 1]] },
        { "type": "Polygon", "properties": { "name": "Est" }, "arcs": [[-2, 2]] }
      ]
    }
  },
  "arcs": [
    [[2.35, 48.70], [2.10, 48.70], [2.10, 49.00], [2.35, 49.00]],
    [[2.35, 49.00], [2.35, 48.70]],
    [[2.35, 49.00], [2.60, 49.00], [2.60, 48.70], [2.35, 48.70]]
  ]
}
```

## STL ASCII

Faites glisser le tétraèdre pour le faire pivoter.

```stl
solid tetraedre
  facet normal 0 0 -1
    outer loop
      vertex 0 0 0
      vertex 0 2 0
      vertex 2 0 0
    endloop
  endfacet
  facet normal 0 -1 0
    outer loop
      vertex 0 0 0
      vertex 2 0 0
      vertex 0 0 3
    endloop
  endfacet
  facet normal -1 0 0
    outer loop
      vertex 0 0 0
      vertex 0 0 3
      vertex 0 2 0
    endloop
  endfacet
  facet normal 0.639602 0.639602 0.426401
    outer loop
      vertex 2 0 0
      vertex 0 2 0
      vertex 0 0 3
    endloop
  endfacet
endsolid tetraedre
```

## Formules LaTeX

Une formule en ligne peut s’insérer dans une phrase comme $c = \sqrt{a^2 + b^2}$. La variante GitHub $`x_1 + x_2`$ fonctionne aussi.

Les doubles dollars affichent la formule dans son propre bloc.

$$
x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}
$$

Un bloc `math` affiche ici l’identité d’Euler.

```math
e^{i\pi} + 1 = 0
```

## Encadrés GitHub

> [!NOTE]
> Un encadré accepte le **gras** et les autres éléments Markdown.

> [!TIP]
> Réduisez la fenêtre pour vérifier que les cartes s’adaptent à sa largeur.

> [!IMPORTANT]
> Les coordonnées GeoJSON sont écrites dans l’ordre longitude, latitude.

> [!WARNING]
> Une erreur de syntaxe peut laisser apparaître le code du bloc à la place du rendu.

> [!CAUTION]
> Gardez les triples accents graves de fermeture lorsque vous modifiez un bloc.

## Note de bas de page

Ce second appel renvoie à la même note que celui de l’introduction[^autonome]. Cliquez sur son numéro, puis utilisez la flèche de retour dans la note.

[^autonome]: Le fichier contient les données de chaque exemple. CyMD fournit les moteurs de rendu et le fond de carte.
