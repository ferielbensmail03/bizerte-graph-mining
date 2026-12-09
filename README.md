# Bizerte — Applied Spatial Graph Mining (S1–S8)

Graph-mining analysis of the road network, urban zones and delegations of the **Bizerte governorate (Tunisia)**, with an interactive web map.

🗺️ **Interactive map:** https://ferielbensmail03.github.io/bizerte-graph-mining/

> Academic project — M2 Artificial Intelligence & Big Data, Université Paris Dauphine–PSL.
> Pipeline: Google Colab (Python, GeoPandas, NetworkX, PyTorch) → QGIS → qgis2web (Leaflet).

---

## Objective

Measure how well the 291 urban zones of Bizerte are connected by the mapped road network: which junctions are central, which road sections are critical, where travel detours are long, and how the 14 delegations compare in road access and vulnerability.

## Data

| Layer | Content | Features |
|---|---|---|
| `ADM_BZ32` | Administrative polygons (`ADM_GOV = BIZERTE`) | 16 = 14 delegations + LACS special area + a second Bizerte Nord polygon |
| `RTE_BZ32` | Road lines with `RTE_TYP` codes (2–5) | 10,649 usable lines |
| `ZU_BZ32` | Urban zones | 291 |

The source shapefiles have **no `.prj`**; coordinates fit UTM 32N, so **EPSG:32632** was assigned without moving geometry. Source data were provided for the course and are **not included** in this repository.

## Repository structure

```
notebook/   BizerteGraphMining.ipynb   executed notebook (S1–S8, interpretations in English)
outputs/    GeoPackage (EPSG:32632) + GeoJSON layers (EPSG:4326)
qgis/       QGIS project (symbology, aliases, pop-ups)
docs/       qgis2web export served by GitHub Pages
```

## Methods and main results

| Session | Method | Key result |
|---|---|---|
| **S1** Road network | Roads noded at 2D crossings, length-weighted graph; urban points attached to the nearest road line | 11,714 nodes, 13,210 edges, 244 components; 273/291 zones on the main component |
| **S2** Centrality | Sampled weighted betweenness (k = 800); unweighted Louvain | Top-5 junctions on one Mateur corridor, yet removing any leaves S(1) ≈ 0.9999 — central ≠ critical; 72 communities (modularity 0.967), weak match with delegations (ARI 0.26) |
| **S3** Link testing | Zones linked if road trip ≤ 6 km; 20 held-out links vs distance-matched negatives | Adamic–Adar AUC 0.939 vs 0.522 for straight-line baseline; 1,455 pairs ≤ 10 km with detour ratio ≥ 1.5 (unverified shortcut hypotheses) |
| **S4** Motifs | Triangles, transitivity vs 25 degree-preserving rewired graphs | Transitivity 0.711 vs 0.022 (z ≈ 143), driven by spatial proximity; zone 97 (Menzel Djemil) links 3 unconnected groups |
| **S5** Node profiles | 5-step random walk; same- vs cross-delegation neighbour counts | Only 9.4% of links cross delegations; zone 33 (Zarzouna) is the main inter-delegation connector |
| **S6** Failures | Bridges, articulation points, single edge and node removal | Worst bridge isolates 4 Djoumine zones (2.9% of zone pairs); a junction failure moves S(1) only to 0.9993 while cutting 1.5% of pairs |
| **S7** Message passing | 1-/2-hop access averages; MLP vs GCN, 3 delegations held out | MLP 5.9 km MAE ≈ straight-line × detour rule; GCN 7.4 km — the graph model does not improve this test |
| **S8** Delegations | Typed graph (membership ≠ road access); 14-delegation summary | Longest road trips to Bizerte: Djoumine (80.6 km), Sedjnane (70.2 km); Djoumine most bridge-vulnerable (54%); access gap and road trip weakly related (ρ = 0.17); LACS kept separate |

## Web map

Delegations coloured by median road trip to Bizerte, urban zones by distance to the nearest road, critical roads by urban pairs lost if cut, key junctions, the S6 critical bridge and failed junction, S4/S5 highlighted zones, and **unverified** shortcut hypotheses as dashed lines. Click a feature to open its pop-up.

## Limitations

1. Mapped 2D crossings are not proof of drivable junctions; access connectors are straight-line approximations, not surveyed roads.
2. Road distances are mapped topology only (no speeds, no travel time); the source CRS was assigned from coordinates and should be checked against metadata.

## Reproduce

1. Open `notebook/BizerteGraphMining.ipynb` in Google Colab.
2. *Runtime → Run all* and upload the source ZIP when prompted (≈ 3 min).
3. The last cell downloads `Bizerte_outputs.zip` (GeoPackage + GeoJSON) for QGIS.

## Author

**Feriel Ben Ismail** — M2 AI & Big Data, Université Paris Dauphine–PSL · [GitHub](https://github.com/ferielbensmail03) · [LinkedIn](https://linkedin.com/in/feriel-ben-ismail-b1554422b)
