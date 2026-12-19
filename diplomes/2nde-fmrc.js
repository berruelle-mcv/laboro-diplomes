// ================================================
//   Bibliothèque de diplômes LABORO — Seconde professionnelle
//   « Famille des métiers de la relation client » (accueil, commerce et vente)
//   Entrée « 2nde-fmrc » (v1, 19/12/2026).
//
//   Source : Vademecum « Ressources pour la classe de seconde professionnelle —
//   Famille des métiers de la relation client », septembre 2019 :
//   p. 6 (compétences professionnelles communes, recopiées MOT POUR MOT) ;
//   p. 7-9 (repères : correspondances avec les Bac Pro Métiers de l'accueil et MCV).
//
//   Décision de Pascal (19/12/2026) : « être au plus près du référentiel ».
//   - Grille = les 10 sous-compétences du texte, rangées sous les 3 compétences.
//   - Pas de compétence « Accueil » à part (ACC de LABORO Sport & Outdoor) :
//     l'accueil fait partie de « Intégrer la relation client… » (Prendre contact…).
//     L'équilibre accueil / commerce / vente se règle par missions (champ « axe »).
//   - Le texte officiel n'a PAS de codes : RC1… RC3.3 suivent l'ordre du document.
//     C'est la seule chose ajoutée, purement technique (jamais présentée comme officielle).
//   - Aucune épreuve : la seconde ne certifie pas.
// ================================================
const DIPLOME = {
  id: "2nde-fmrc",
  nom: "Seconde professionnelle — Famille des métiers de la relation client",
  version: "2026-12-19c",
  bibliotheque: {
    reference: "Vademecum « Ressources pour la classe de seconde professionnelle — Famille des métiers de la relation client », septembre 2019, p. 6-9",
    codes: "RC1 à RC3.3 : codes techniques LABORO (le texte officiel n'en a pas), dans l'ordre du document",
    apres: ["bacpro-mcv"]   // + bacpro-accueil quand l'entrée existera
  },

  niveaux: [
    { id: "2nde", label: "Seconde", ordre: 1 }
  ],

  options: [],

  profils: [
    { id: "2nde", niveau: "2nde", option: null, missions: ["MISSIONS_2NDE"],
      filtres: ["RC1", "RC2", "RC3"], portfolio: false, reflexivite: false, prepa_e2: null }
  ],

  // correspondances : repères du vademecum (p. 7-9), par compétence commune.
  //   bacpro-mcv     : codes officiels de l'entrée bacpro-mcv de cette bibliothèque
  //   bacpro-accueil : numéros du référentiel du Bac Pro Métiers de l'accueil (entrée à venir)
  blocs: [
    { id: "RC1", label: "Intégrer la relation client dans un cadre « omnicanal »", filtre: "RC1",
      libelle_menu: "Intégrer la relation client dans un cadre « omnicanal »",
      correspondances: { "bacpro-mcv": ["C1.2", "C3.2", "C4A.2", "C4A.3", "C4B.3"], "bacpro-accueil": ["1.1", "1.2", "1.3", "1.4", "3.1"] } },
    { id: "RC2", label: "Assurer le suivi de la relation client", filtre: "RC2",
      libelle_menu: "Assurer le suivi de la relation client",
      correspondances: { "bacpro-mcv": ["C2.1", "C2.2", "C2.3", "C2.4", "C3.2", "C4A.1", "C4B.5"], "bacpro-accueil": ["2.2", "3.1", "3.2", "3.3"] } },
    { id: "RC3", label: "Collecter et exploiter l'information dans le cadre de la relation client", filtre: "RC3",
      libelle_menu: "Collecter et exploiter l'information dans le cadre de la relation client",
      correspondances: { "bacpro-mcv": ["C1.1", "C2.2", "C2.4", "C3.1", "C4A.1", "C4B.1", "C4B.3"], "bacpro-accueil": ["2.1", "3.2"] } }
  ],

  competences: [
    { code: "RC1.1", bloc: "RC1", code_officiel: null, label: "Prendre contact" },
    { code: "RC1.2", bloc: "RC1", code_officiel: null, label: "Identifier le besoin" },
    { code: "RC1.3", bloc: "RC1", code_officiel: null, label: "Identifier le client et ses caractéristiques" },
    { code: "RC1.4", bloc: "RC1", code_officiel: null, label: "Proposer une solution adaptée au parcours client" },
    { code: "RC2.1", bloc: "RC2", code_officiel: null, label: "Gérer le suivi de la demande" },
    { code: "RC2.2", bloc: "RC2", code_officiel: null, label: "Satisfaire le client" },
    { code: "RC2.3", bloc: "RC2", code_officiel: null, label: "Fidéliser le client" },
    { code: "RC3.1", bloc: "RC3", code_officiel: null, label: "Assurer la veille informationnelle et commerciale" },
    { code: "RC3.2", bloc: "RC3", code_officiel: null, label: "Traiter et exploiter l'information" },
    { code: "RC3.3", bloc: "RC3", code_officiel: null, label: "Diffuser l'information" }
  ],

  sous_competences: {},
  transversales: [],

  // Degrés de maîtrise : le vademecum de 2nde n'en prescrit pas. Décision de Pascal (19/12/2026) :
  // même échelle que les grilles officielles du Bac Pro, pour que l'élève garde la même
  // échelle de la 2nde à la Terminale. Seuils : à fixer.
  degres_maitrise: {
    source: "Repris des grilles d'évaluation nationales du Bac Pro MCV (non prescrit en 2nde)",
    degres: [
      { n: 1, label: "Novice" }, { n: 2, label: "Débrouillé" }, { n: 3, label: "Averti" }, { n: 4, label: "Expert" }
    ],
    non_traite: "NT"
  },

  // Paliers = difficulté des missions (outil LABORO, pas une notion officielle).
  // Décisions de Pascal (19/12/2026) : parcours de base aux paliers 1 et 2 ; palier 3 = missions « défi »
  // FACULTATIVES (différenciation, ouvertes après le palier 2). Le degré Expert exige partout une mission
  // de palier ≥ 3 : sans missions « défi », une 2nde plafonne à Averti. Rien ne dépend du niveau d'un
  // établissement : LABORO doit pouvoir être adopté ailleurs (autres lycées, AFPA, GRETA…).
  paliers: [1, 2, 3],
  palier_reserve: {},

  // « 2nde » : valeur portée aujourd'hui par les missions de 2nde de LABORO Sport & Outdoor.
  options_missions: ["commun", "2nde"],

  epreuves: []
};
if (typeof module !== "undefined") module.exports = DIPLOME;
