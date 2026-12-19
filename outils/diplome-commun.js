// ================================================
//   laboro-diplomes — fonctions communes aux outils (Node, sans dépendance)
//   charger(fichier)  → objet DIPLOME d'un fichier « const DIPLOME = {…} »
//                       (entrée de la bibliothèque ou data/diplome.js d'une plateforme)
//   verifier(D)       → { erreurs: [...], remarques: [...], controles: n }
// ================================================
"use strict";
const fs = require("fs");
const vm = require("vm");

function charger(fichier) {
  const code = fs.readFileSync(fichier, "utf8");
  const ctx = vm.createContext({ module: undefined });
  vm.runInContext(code + "\n;globalThis.__D = DIPLOME;", ctx, { filename: fichier });
  return JSON.parse(JSON.stringify(ctx.__D));
}

function verifier(D) {
  const erreurs = [], remarques = [];
  let controles = 0;
  const exiger = (cond, msg) => { controles++; if (!cond) erreurs.push(msg); };
  const doublons = (liste, quoi) => {
    const vus = {};
    liste.forEach((x) => { exiger(!vus[x], quoi + " en double : « " + x + " »"); vus[x] = 1; });
  };

  exiger(D && typeof D === "object", "DIPLOME absent");
  if (!D || typeof D !== "object") return { erreurs, remarques, controles };
  ["id", "nom", "version"].forEach((k) => exiger(typeof D[k] === "string" && D[k], "champ « " + k + " » manquant"));
  ["niveaux", "options", "profils", "blocs", "competences", "transversales", "paliers", "options_missions", "epreuves"]
    .forEach((k) => exiger(Array.isArray(D[k]), "champ « " + k + " » : liste attendue"));
  if (erreurs.length) return { erreurs, remarques, controles };

  const niveaux = D.niveaux.map((n) => n.id);
  const options = D.options.map((o) => o.id);
  const blocs = D.blocs.map((b) => b.id);
  const codes = D.competences.map((c) => c.code);
  const transv = D.transversales.map((t) => t.code);
  const profils = D.profils.map((p) => p.id);
  doublons(niveaux, "niveau"); doublons(options, "option"); doublons(blocs, "bloc");
  doublons(codes.concat(transv), "code de compétence"); doublons(profils, "profil");
  doublons(D.blocs.map((b) => b.filtre), "filtre de bloc");

  // Niveaux
  D.niveaux.forEach((n) => exiger(typeof n.ordre === "number" && n.label, "niveau " + n.id + " : label et ordre attendus"));
  const derniers = D.niveaux.filter((n) => n.derniere_annee);
  exiger(derniers.length <= 1, "plusieurs niveaux marqués « derniere_annee »");
  if (!derniers.length) remarques.push("aucun niveau « derniere_annee » (pas d'accueil des épreuves)");

  // Options ↔ blocs
  D.options.forEach((o) => {
    const b = D.blocs.find((x) => x.id === o.bloc);
    exiger(!!b, "option " + o.id + " : bloc inconnu « " + o.bloc + " »");
    if (b) exiger(b.option === o.id, "option " + o.id + " : le bloc " + b.id + " ne porte pas option: \"" + o.id + "\"");
  });
  D.blocs.forEach((b) => {
    exiger(b.label && b.filtre, "bloc " + b.id + " : label et filtre attendus");
    if (b.option) exiger(options.includes(b.option), "bloc " + b.id + " : option inconnue « " + b.option + " »");
  });

  // Profils
  D.profils.forEach((p) => {
    exiger(niveaux.includes(p.niveau), "profil " + p.id + " : niveau inconnu « " + p.niveau + " »");
    exiger(p.option === null || options.includes(p.option), "profil " + p.id + " : option inconnue « " + p.option + " »");
    exiger(Array.isArray(p.missions) && p.missions.length && p.missions.every((m) => /^MISSIONS_[A-Z0-9_]+$/.test(m)),
      "profil " + p.id + " : listes de missions MISSIONS_… attendues");
    (p.filtres || []).forEach((f) => exiger(D.blocs.some((b) => b.filtre === f) || transv.includes(f),
      "profil " + p.id + " : filtre « " + f + " » sans bloc ni transversale"));
    (p.filtres || []).forEach((f) => {
      const b = D.blocs.find((x) => x.filtre === f);
      if (b && b.option) exiger(b.option === p.option, "profil " + p.id + " : filtre " + f + " d'une autre option (" + b.option + ")");
    });
    ["portfolio", "reflexivite"].forEach((k) => exiger(typeof p[k] === "boolean", "profil " + p.id + " : « " + k + " » doit valoir true ou false"));
    exiger(p.prepa_e2 === null || options.includes(p.prepa_e2), "profil " + p.id + " : prepa_e2 inconnu « " + p.prepa_e2 + " »");
  });

  // Compétences : bloc connu, et le moteur doit retrouver ce bloc par le préfixe le plus long
  D.competences.forEach((c) => {
    exiger(blocs.includes(c.bloc), "compétence " + c.code + " : bloc inconnu « " + c.bloc + " »");
    exiger("code_officiel" in c, "compétence " + c.code + " : champ code_officiel manquant (null si le texte officiel n'a pas de code)");
    exiger(c.label, "compétence " + c.code + " : label (intitulé du référentiel) manquant");
    let best = null;
    D.blocs.forEach((b) => { if (c.code.indexOf(b.filtre) === 0 && (!best || b.filtre.length > best.filtre.length)) best = b; });
    const estBlocEntier = blocs.includes(c.code);
    if (!estBlocEntier) exiger(best && best.id === c.bloc, "compétence " + c.code + " : le moteur la rangerait dans " + (best ? best.id : "aucun bloc") + " au lieu de " + c.bloc);
  });
  Object.keys(D.sous_competences || {}).forEach((k) =>
    exiger(codes.includes(D.sous_competences[k]), "sous-compétence " + k + " → « " + D.sous_competences[k] + " » absente de la grille"));

  // Transversales
  D.transversales.forEach((t) => {
    exiger(t.label, "transversale " + t.code + " : label manquant");
    (t.profils || []).forEach((p) => exiger(profils.includes(p), "transversale " + t.code + " : profil inconnu « " + p + " »"));
    exiger(t.coef === undefined || typeof t.coef === "number", "transversale " + t.code + " : coef numérique attendu");
  });

  // Paliers
  D.paliers.forEach((p) => exiger(Number.isInteger(p) && p > 0, "palier invalide « " + p + " »"));
  Object.keys(D.palier_reserve || {}).forEach((k) => {
    exiger(D.paliers.includes(Number(k)), "palier_reserve : palier " + k + " absent de « paliers »");
    exiger(niveaux.includes(D.palier_reserve[k]), "palier_reserve : niveau inconnu « " + D.palier_reserve[k] + " »");
  });

  // Degrés de maîtrise (facultatif) : liste ordonnée 1…n, intitulés présents
  if (D.degres_maitrise) {
    const dg = D.degres_maitrise.degres || [];
    exiger(D.degres_maitrise.source, "degres_maitrise : source manquante");
    exiger(dg.length >= 2 && dg.every((d, i) => d.n === i + 1 && d.label), "degres_maitrise : degrés 1…n avec intitulés attendus");
  }

  // Options des missions
  options.forEach((o) => exiger(D.options_missions.includes(o), "options_missions : option « " + o + " » manquante"));

  // Épreuves
  doublons(D.epreuves.map((e) => e.id), "épreuve");
  const blocsEnEpreuve = {};
  D.epreuves.forEach((e) => {
    exiger(e.label && typeof e.coef === "number" && e.coef > 0, "épreuve " + e.id + " : label et coef > 0 attendus");
    exiger(["CCF", "ponctuel"].includes(e.mode), "épreuve " + e.id + " : mode CCF ou ponctuel attendu");
    const tous = (e.blocs || []).slice();
    Object.keys(e.blocs_par_option || {}).forEach((o) => {
      exiger(options.includes(o), "épreuve " + e.id + " : option inconnue « " + o + " »");
      (e.blocs_par_option[o] || []).forEach((b) => { if (!tous.includes(b)) tous.push(b); });
    });
    tous.forEach((b) => {
      exiger(blocs.includes(b), "épreuve " + e.id + " : bloc inconnu « " + b + " »");
      exiger(!blocsEnEpreuve[b], "bloc " + b + " dans deux épreuves (" + blocsEnEpreuve[b] + ", " + e.id + ")");
      blocsEnEpreuve[b] = e.id;
    });
  });
  blocs.forEach((b) => { if (!blocsEnEpreuve[b]) remarques.push("bloc " + b + " dans aucune épreuve (coef 1 dans le score)"); });

  return { erreurs, remarques, controles };
}

function afficher(nom, r) {
  if (r.erreurs.length) console.log("❌ " + nom + " : " + r.erreurs.length + " erreur(s) sur " + r.controles + " contrôles\n  - " + r.erreurs.join("\n  - "));
  else console.log("✅ " + nom + " : " + r.controles + " contrôles, aucune erreur");
  if (r.remarques.length) console.log("  remarques :\n  - " + r.remarques.join("\n  - "));
}

module.exports = { charger, verifier, afficher };
