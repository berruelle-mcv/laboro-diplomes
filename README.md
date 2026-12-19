# laboro-diplomes — bibliothèque de diplômes LABORO

Un fichier par diplôme (`diplomes/<id>.js`), écrit une fois, vérifié, puis **jamais recopié à la main** :
chaque plateforme reçoit un `data/diplome.js` **généré** avec les profils qu'elle garde.

| Entrée | État | Profils |
|---|---|---|
| `bacpro-mcv` | v 2026-12-19b — bloc 4 détaillé et intitulés officiels validés par Pascal | 1ere-AGEC, Term-AGEC, 1ere-PVOC, Term-PVOC |
| `2nde-fmrc` | v 2026-12-19 — texte du vademecum (sept. 2019) mot pour mot, à valider par Pascal | 2nde |

## Règles
- **Codes officiels du référentiel** (C2.2 = services associés, C4A.1…, C4B.1…). Les plateformes
  actuelles (MCV, Auto) gardent leurs codes historiques et leur propre `data/diplome.js` : pas de migration.
- **Structure seulement** (niveaux, options, profils, blocs, compétences, paliers, épreuves).
  L'habillage (postes, messages, postures) est dans le `data/univers.js` de chaque plateforme.
- **Intitulés du référentiel uniquement**, jamais d'abrégé inventé (décision de Pascal, 19/12/2026).
- Même format que `data/diplome.js` du moteur, plus : `label` (intitulé du référentiel) des
  compétences, `activite` des blocs (référentiel des activités), `intitule_officiel` des épreuves,
  `bibliotheque` (référence réglementaire, sources, entrée précédente du cursus).
- Quand le texte officiel n'a pas de codes (2nde), codes techniques dans l'ordre du document, `code_officiel: null`.
- `blocs[].correspondances` : repères officiels vers d'autres entrées (contrôlés par le vérificateur).
- Les décisions pédagogiques (profils, coefficients, intitulés) sont celles de Pascal.

## Grilles d'évaluation officielles
`grilles/<diplome>.js` : critères, indicateurs et descripteurs des 4 degrés de maîtrise, mot pour mot,
rattachés aux compétences de l'entrée. Bac Pro MCV : E31, E32, E33 situations 1 et 2 (CCF, 2022) ; **pas de grille d'E2** (elle change à chaque sujet) : « Bloc 4A / 4B — critères du référentiel (évalué à l'E2) » = critères officiels du référentiel + descripteurs construits par LABORO (`type: "criteres_referentiel"`, `descripteurs_officiels: false`), propres à MCV.
`referentiel/bacpro-mcv-bloc4.js` : référentiel du bloc 4 compétence par compétence (mot pour mot, CERPEG).

## Outils (Node, sans dépendance)
```bash
node outils/verifier-diplome.js                       # vérifie toutes les entrées
node outils/verifier-grilles.js                       # vérifie les grilles d'évaluation
node outils/generer-diplome.js --diplome bacpro-mcv --profils 1ere-AGEC,Term-AGEC [--banque PVOC]
node outils/generer-diplome.js --reglages reglages.json   # { "id", "diplome": { "bibliotheque", "profils", "options_banque" } }
node tests/equivalence-actuels.js <mcv-91> <laboro-auto>  # bibliothèque ≡ fichiers en production ?
```
- Le générateur vérifie l'entrée puis le fichier produit, écrit dans `sortie/` par défaut et
  n'écrase rien sans `--remplacer`. En-tête : source, version, empreinte, profils retenus.
- `--banque` / `options_banque` : options gardées sans profil d'élève, pour que leurs missions
  restent dans la banque enseignant (ce que fait MCV aujourd'hui avec PVOC).
- Le test d'équivalence charge le **vrai `js/profil.js`** de chaque dépôt avec l'ancien puis le
  nouveau diplôme et compare, mission par mission, le coefficient dans le score, le portfolio,
  l'accueil de Terminale et les champs de profil. Tout écart non prévu le fait échouer.
