#!/usr/bin/env node
// ================================================
//   Test : la bibliothèque (bacpro-mcv) décrit-elle le même diplôme que les deux
//   data/diplome.js en production ? Codes historiques traduits par code_officiel.
//
//   node tests/equivalence-actuels.js <dépôt mcv-91> <dépôt laboro-auto>
//
//   1. Structure : niveaux, profils, blocs, épreuves, paliers.
//   2. Moteur : le VRAI js/profil.js de chaque dépôt, chargé avec l'ancien puis le
//      nouveau diplôme → coefMission pour chaque mission réelle, epreuvesPortfolio par
//      option, epreuvesAccueil, profilChamp, estDerniereAnnee.
//   Tout écart non listé dans ATTENDUS fait échouer le test.
// ================================================
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { charger } = require("../outils/diplome-commun");
const { filtrer } = require("../outils/generer-diplome");

const [depotMCV, depotAuto] = process.argv.slice(2);
if (!depotMCV || !depotAuto) { console.error("usage : node tests/equivalence-actuels.js <mcv-91> <laboro-auto>"); process.exit(2); }
const BIB = charger(path.join(__dirname, "..", "diplomes", "bacpro-mcv.js"));

const UNIVERS = [
  { nom: "MCV", depot: depotMCV, profils: ["1ere-AGEC", "Term-AGEC"], banque: ["PVOC"], options: ["AGEC", "PVOC"],
    code: { "C2.1b": "C2.2", "C2.2": "C2.3", "C2.3": "C2.4" }, bloc: {}, filtre: { B4: "C4B" } },
  { nom: "Auto", depot: depotAuto, profils: ["1ere-PVOC", "Term-PVOC"], banque: [], options: ["PVOC"],
    code: {}, bloc: { G4: "G4B" }, filtre: { B4: "C4B" } }
];
// Écarts voulus (décisions documentées dans claude/bibliotheque-diplomes-2026-12-19.md)
const ATTENDUS = [
  /^MCV grille : /,                                 // G4A, G4B (blocs entiers) → C4A.1…, C4B.1… officiels
  /^MCV épreuve E2 blocs-fantômes/,                 // « G4 » cité par l'E2 de MCV sans exister (reste sans effet)
  /^Auto profil 1ere-PVOC missions : /,             // 3 listes PVOC_1/2/3 → convention MISSIONS_PVOC_1
  /^Auto paliers : /, /^Auto palier_reserve : /,    // palier 4 (réservé Terminale) disponible en PVOC
  /^(MCV|Auto) options_missions : /                 // « 2nde » hors bibliothèque ; « commun » ajouté à Auto
];
const codeOff = (u, c) => (/^B4\.\d$/.test(c) ? "C4B." + c.slice(3) : (u.code[c] || c));
const blocNeuf = (u, b) => u.bloc[b] || b;

const ecarts = [];
const comparer = (u, quoi, ancien, neuf) => {
  const a = JSON.stringify(ancien), n = JSON.stringify(neuf);
  if (a !== n) ecarts.push(u.nom + " " + quoi + " : " + a + " → " + n);
};

function moteur(depot, D, missionsCode) {
  // Contexte « navigateur » minimal : window = globalThis, DIPLOME global, profil.js du dépôt.
  const ctx = { console: { info() {}, warn() {}, log() {} }, document: { readyState: "loading" } };
  ctx.window = ctx; ctx.addEventListener = () => {};
  vm.createContext(ctx);
  vm.runInContext("const DIPLOME = " + JSON.stringify(D) + ";", ctx);
  vm.runInContext(fs.readFileSync(path.join(depot, "js", "profil.js"), "utf8"), ctx, { filename: "profil.js" });
  if (missionsCode) vm.runInContext(missionsCode, ctx);
  return ctx;
}

let nbCas = 0;
UNIVERS.forEach((u) => {
  const A = charger(path.join(u.depot, "data", "diplome.js"));
  const N = filtrer(BIB, u.profils, u.banque);

  // ── 1. Structure ──
  const nivA = A.niveaux.filter((n) => N.niveaux.some((x) => x.id === n.id));
  comparer(u, "niveaux", nivA, N.niveaux);
  u.profils.forEach((id) => {
    const pa = A.profils.find((p) => p.id === id), pn = N.profils.find((p) => p.id === id);
    if (!pa) { ecarts.push(u.nom + " profil " + id + " absent de l'ancien fichier"); return; }
    ["niveau", "option", "portfolio", "reflexivite", "prepa_e2"].forEach((k) => comparer(u, "profil " + id + " " + k, pa[k], pn[k]));
    comparer(u, "profil " + id + " missions", pa.missions, pn.missions);
    comparer(u, "profil " + id + " filtres", pa.filtres.map((f) => u.filtre[f] || f), pn.filtres);
  });
  A.blocs.forEach((b) => {
    const bn = N.blocs.find((x) => x.id === blocNeuf(u, b.id));
    if (!bn) { ecarts.push(u.nom + " bloc " + b.id + " absent de la bibliothèque"); return; }
    ["label", "libelle_menu", "option"].forEach((k) => comparer(u, "bloc " + b.id + " " + k, b[k], bn[k]));
    comparer(u, "bloc " + b.id + " filtre", u.filtre[b.filtre] || b.filtre, bn.filtre);
  });
  // Grille : compétences de l'ancien fichier traduites en codes officiels
  const grilleA = A.competences.map((c) => c.code_officiel).sort();
  const grilleN = N.competences.map((c) => c.code).sort();
  comparer(u, "grille", grilleA, grilleN);
  A.competences.forEach((c) => {
    const n = N.competences.find((x) => x.code === c.code_officiel);
    if (n) comparer(u, "compétence " + c.code + " bloc", blocNeuf(u, c.bloc), n.bloc);
  });
  A.epreuves.forEach((e) => {
    const en = N.epreuves.find((x) => x.id === e.id);
    if (!en) { ecarts.push(u.nom + " épreuve " + e.id + " absente"); return; }
    ["label", "coef", "mode", "titre_court", "contenu", "texte_coef"].forEach((k) => comparer(u, "épreuve " + e.id + " " + k, e[k], en[k]));
  });
  A.epreuves.forEach((e) => { const f = (e.blocs || []).filter((b) => !A.blocs.some((x) => x.id === b)); if (f.length) ecarts.push(u.nom + " épreuve " + e.id + " blocs-fantômes : " + f.join(", ")); });
  comparer(u, "paliers", A.paliers, N.paliers);
  comparer(u, "palier_reserve", A.palier_reserve, N.palier_reserve);
  comparer(u, "options_missions", A.options_missions, N.options_missions);
  comparer(u, "transversales (hors 2nde)", A.transversales.filter((t) => (t.profils || []).some((p) => u.profils.includes(p))), N.transversales);

  // ── 2. Comportement du moteur (vrai profil.js) ──
  const missionsJs = fs.readFileSync(path.join(u.depot, "data", "missions.js"), "utf8");
  const mA = moteur(u.depot, A, missionsJs), mN = moteur(u.depot, N, null);
  const missions = vm.runInContext("typeof MISSIONS !== 'undefined' ? MISSIONS : []", mA)
    .filter((m) => m.option === "commun" || u.options.includes(m.option));   // missions des profils retenus
  missions.forEach((m) => {
    nbCas++;
    comparer(u, "coefMission " + m.id + " (" + m.comp + "→" + codeOff(u, m.comp) + ")", mA.coefMission(m.comp), mN.coefMission(codeOff(u, m.comp)));
  });
  u.options.concat([null]).forEach((o) => {
    nbCas++;
    const pa = mA.epreuvesPortfolio(o).map((e) => Object.assign({}, e, { groupes: e.groupes.filter((g) => A.blocs.some((b) => b.id === g)).map((g) => blocNeuf(u, g)) }));
    const pn = mN.epreuvesPortfolio(o);
    comparer(u, "epreuvesPortfolio(" + o + ")", pa, pn);
    comparer(u, "epreuvesPortfolio(" + o + ")", pa, pn);
  });
  nbCas++; comparer(u, "epreuvesAccueil", mA.epreuvesAccueil(), mN.epreuvesAccueil());
  u.profils.forEach((id) => {
    ["portfolio", "reflexivite", "prepa_e2"].forEach((k) => { nbCas++; comparer(u, "profilChamp(" + id + "," + k + ")", mA.profilChamp(id, k), mN.profilChamp(id, k)); });
    nbCas++; comparer(u, "estDerniereAnnee(" + id + ")", mA.estDerniereAnnee(id), mN.estDerniereAnnee(id));
    nbCas++; comparer(u, "profilOption/Niveau(" + id + ")", [mA.profilOption(id), mA.profilNiveau(id)], [mN.profilOption(id), mN.profilNiveau(id)]);
  });
  console.log(u.nom + " : " + missions.length + " missions réelles comparées");
});

const attendus = ecarts.filter((e) => ATTENDUS.some((r) => r.test(e)));
const inattendus = ecarts.filter((e) => !ATTENDUS.some((r) => r.test(e)));
console.log("\n" + nbCas + " cas « moteur » + structure. Écarts voulus : " + attendus.length);
attendus.forEach((e) => console.log("  · " + e));
if (inattendus.length) { console.log("\n❌ Écarts NON prévus : " + inattendus.length); inattendus.forEach((e) => console.log("  ✗ " + e)); process.exit(1); }
console.log("\n✅ Aucun écart non prévu : la bibliothèque décrit le même diplôme que MCV (AGEC) et Auto (PVOC).");
