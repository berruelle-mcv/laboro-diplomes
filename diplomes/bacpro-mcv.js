// ================================================
//   Bibliothèque de diplômes LABORO — Bac Pro Métiers du Commerce et de la Vente
//   Entrée « bacpro-mcv » (v1, 19/12/2026), écrite à partir des deux data/diplome.js
//   en production (LABORO Sport & Outdoor = MCV/AGEC, LABORO Auto = PVOC) et du
//   référentiel (arrêté du 17 décembre 2018, options A et B).
//
//   Ce fichier n'est JAMAIS chargé tel quel par une plateforme : l'outil
//   outils/generer-diplome.js en tire le data/diplome.js d'une plateforme
//   (profils retenus seulement).
//
//   Différences voulues avec les deux fichiers actuels :
//   - CODES OFFICIELS partout (C2.2 = services associés, C4A.1…, C4B.1…) :
//     aucune table de correspondance pour les nouvelles plateformes.
//     Les plateformes actuelles (codes historiques C2.1b, B4.x, G4A) ne sont
//     pas migrées : elles gardent leur propre data/diplome.js.
//   - Bloc 4 : les compétences du référentiel sont dans la grille
//     (C4A.1 à C4A.3, C4B.1 à C4B.5), comme sur LABORO Auto — plus de
//     regroupement en « G4A » / « G4B ».           [À VALIDER PAR PASCAL]
//   - La 2nde n'est pas ici : elle a sa propre entrée (2nde famille des
//     métiers de la relation client, commune aux Bac Pro MCV et Accueil).
//   - label / label_court : intitulé du référentiel / intitulé court de la grille.
//
//   Ici : la STRUCTURE seulement. L'habillage (postes, messages, postures)
//   reste dans l'univers de chaque plateforme (data/univers.js).
// ================================================
const DIPLOME = {
  id: "bacpro-mcv",
  nom: "Bac Pro Métiers du Commerce et de la Vente",
  version: "2026-12-19",
  bibliotheque: {
    reference: "Arrêté du 17 décembre 2018 (NOR MENE1834577A), options A et B",
    sources: ["mcv-91/data/diplome.js (2026-12-10, lots 1 à 6)", "laboro-auto/data/diplome.js (2026-12-10, lots 1 à 6)"],
    avant: "2nde-fmrc"   // entrée de la bibliothèque qui précède (cursus en 3 ans)
  },

  niveaux: [
    { id: "1ere", label: "Première",  ordre: 2 },
    { id: "term", label: "Terminale", ordre: 3, derniere_annee: true }
  ],

  options: [
    { id: "AGEC", bloc: "G4A", label: "Option A — Animation et gestion de l'espace commercial" },
    { id: "PVOC", bloc: "G4B", label: "Option B — Prospection clientèle et valorisation de l'offre commerciale" }
  ],

  // Profils proposés. Une plateforme en garde certains (réglage « diplome.profils »).
  //   missions : noms des listes de data/missions.js (convention, reprise des plateformes actuelles)
  profils: [
    { id: "1ere-AGEC", niveau: "1ere", option: "AGEC", missions: ["MISSIONS_AGEC_1"],
      filtres: ["C1", "C2", "C3", "C4A"], portfolio: true, reflexivite: true, prepa_e2: null },
    { id: "Term-AGEC", niveau: "term", option: "AGEC", missions: ["MISSIONS_AGEC_T"],
      filtres: ["C1", "C2", "C3", "C4A"], portfolio: true, reflexivite: true, prepa_e2: "AGEC" },
    { id: "1ere-PVOC", niveau: "1ere", option: "PVOC", missions: ["MISSIONS_PVOC_1"],
      filtres: ["C1", "C2", "C3", "C4B"], portfolio: true, reflexivite: true, prepa_e2: null },
    { id: "Term-PVOC", niveau: "term", option: "PVOC", missions: ["MISSIONS_PVOC_T"],
      filtres: ["C1", "C2", "C3", "C4B"], portfolio: true, reflexivite: true, prepa_e2: "PVOC" }
  ],

  // filtre = préfixe des codes de compétences du bloc (menu « compétence » de Mes missions)
  blocs: [
    { id: "G1",  label: "Conseiller et vendre", filtre: "C1", libelle_menu: "Bloc 1 — Conseiller et vendre" },
    { id: "G2",  label: "Suivre les ventes", filtre: "C2", libelle_menu: "Bloc 2 — Suivre les ventes" },
    { id: "G3",  label: "Fidéliser la clientèle et développer la relation client", filtre: "C3", libelle_menu: "Bloc 3 — Fidéliser la clientèle et développer la relation client" },
    { id: "G4A", label: "Animer et gérer l'espace commercial", filtre: "C4A", libelle_menu: "Bloc 4A — Animer et gérer l'espace commercial", option: "AGEC" },
    { id: "G4B", label: "Prospecter et valoriser l'offre commerciale", filtre: "C4B", libelle_menu: "Bloc 4B — Prospecter et valoriser l'offre commerciale", option: "PVOC" }
  ],

  // Grille : code = code officiel (= code porté par les missions des nouvelles plateformes)
  competences: [
    { code: "C1.1",  bloc: "G1",  code_officiel: "C1.1",  label: "Assurer la veille commerciale", label_court: "Veille commerciale" },
    { code: "C1.2",  bloc: "G1",  code_officiel: "C1.2",  label: "Réaliser la vente dans un cadre omnicanal", label_court: "Vente omnicanale" },
    { code: "C1.3",  bloc: "G1",  code_officiel: "C1.3",  label: "Assurer l'exécution de la vente", label_court: "Exécution de la vente" },
    { code: "C2.1",  bloc: "G2",  code_officiel: "C2.1",  label: "Assurer le suivi de la commande du produit et/ou du service", label_court: "Suivi de la commande" },
    { code: "C2.2",  bloc: "G2",  code_officiel: "C2.2",  label: "Mettre en œuvre le ou les services associés", label_court: "Services associés" },
    { code: "C2.3",  bloc: "G2",  code_officiel: "C2.3",  label: "Traiter les retours et les réclamations du client", label_court: "Réclamations client" },
    { code: "C2.4",  bloc: "G2",  code_officiel: "C2.4",  label: "Mesurer et analyser la satisfaction du client", label_court: "Satisfaction client" },
    { code: "C3.1",  bloc: "G3",  code_officiel: "C3.1",  label: "Traiter et exploiter l'information ou le contact client", label_court: "Info & contact client" },
    { code: "C3.2",  bloc: "G3",  code_officiel: "C3.2",  label: "Contribuer à des actions de fidélisation et de développement de la relation client", label_court: "Actions de fidélisation" },
    { code: "C3.3",  bloc: "G3",  code_officiel: "C3.3",  label: "Évaluer les actions de fidélisation et de développement de la relation client", label_court: "Évaluation fidélisation" },
    { code: "C4A.1", bloc: "G4A", code_officiel: "C4A.1", label: "Assurer les opérations préalables à la vente", label_court: "Opérations préalables à la vente" },
    { code: "C4A.2", bloc: "G4A", code_officiel: "C4A.2", label: "Rendre l'unité commerciale attractive et fonctionnelle", label_court: "Unité commerciale attractive" },
    { code: "C4A.3", bloc: "G4A", code_officiel: "C4A.3", label: "Développer la clientèle", label_court: "Développer la clientèle" },
    { code: "C4B.1", bloc: "G4B", code_officiel: "C4B.1", label: "Rechercher et analyser les informations à des fins d'exploitation", label_court: "Rechercher et analyser les informations" },
    { code: "C4B.2", bloc: "G4B", code_officiel: "C4B.2", label: "Participer à la conception d'une opération de prospection", label_court: "Concevoir une prospection" },
    { code: "C4B.3", bloc: "G4B", code_officiel: "C4B.3", label: "Mettre en œuvre une opération de prospection", label_court: "Mettre en œuvre une prospection" },
    { code: "C4B.4", bloc: "G4B", code_officiel: "C4B.4", label: "Suivre et évaluer l'action de prospection", label_court: "Suivre et évaluer la prospection" },
    { code: "C4B.5", bloc: "G4B", code_officiel: "C4B.5", label: "Valoriser les produits et/ou les services", label_court: "Valoriser l'offre" }
  ],

  // Codes officiels dans la grille : aucun regroupement.
  sous_competences: {},

  // Compétences hors blocs d'épreuve : aucune en 1ère / Terminale (l'accueil est en 2nde).
  transversales: [],

  paliers: [1, 2, 3, 4],
  palier_reserve: { 4: "term" },

  // « commun » = mission sans option (toutes les classes de la plateforme) ;
  // le générateur ne garde que « commun » + les options des profils retenus.
  options_missions: ["commun", "AGEC", "PVOC"],

  // Coefficients fournis par Pascal (règlement d'examen), recopiés des fichiers en production.
  epreuves: [
    { id: "E31", label: "Vente-conseil (bloc 1 · Conseiller et vendre)", intitule_officiel: "Vente-conseil", coef: 3, mode: "CCF", blocs: ["G1"],
      titre_court: "Conseiller et vendre", contenu: "Veille commerciale · Réalisation de la vente · Exécution de la vente · Communication" },
    { id: "E32", label: "Suivi des ventes (bloc 2 · Suivre les ventes)", intitule_officiel: "Suivi des ventes", coef: 2, mode: "CCF", blocs: ["G2"],
      titre_court: "Suivre les ventes", contenu: "Suivi commande · Services associés · Réclamations · Satisfaction client" },
    { id: "E33", label: "Fidélisation de la clientèle et développement de la relation client (bloc 3)", intitule_officiel: "Fidélisation de la clientèle et développement de la relation client", coef: 3, mode: "CCF", blocs: ["G3"],
      titre_court: "Développer la relation client", contenu: "Information client · Actions de fidélisation · Évaluation" },
    { id: "E2",  label: "Bloc 4 · épreuve écrite ponctuelle (hors CCF)", intitule_officiel: "Analyse et résolution de situations professionnelles", coef: 4, mode: "ponctuel",
      texte_coef: "Bloc 4 · coef. {coef} · épreuve écrite ponctuelle (hors CCF)",
      blocs_par_option: { AGEC: ["G4A"], PVOC: ["G4B"] }, blocs: ["G4A", "G4B"] }
  ]
};
if (typeof module !== "undefined") module.exports = DIPLOME;
