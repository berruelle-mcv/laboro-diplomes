#!/usr/bin/env node
// Vérifie les grilles d'évaluation (grilles/<diplome>.js) contre l'entrée de la bibliothèque :
// épreuve connue, compétences existantes et appartenant aux blocs de l'épreuve, 4 descripteurs
// non vides par critère, chaque compétence des blocs de l'épreuve couverte par au moins un critère.
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { charger } = require("./diplome-commun");
const dossier = path.join(__dirname, "..", "grilles");
let ko = 0;
fs.readdirSync(dossier).filter((f) => f.endsWith(".js")).forEach((f) => {
  const ctx = vm.createContext({});
  vm.runInContext(fs.readFileSync(path.join(dossier, f), "utf8") + "\n;globalThis.__G = GRILLES;", ctx);
  const G = ctx.__G, D = charger(path.join(__dirname, "..", "diplomes", G.diplome + ".js"));
  const err = [], rem = []; let n = 0;
  const ok = (c, m) => { n++; if (!c) err.push(m); };
  ok(G.degres.length === (D.degres_maitrise ? D.degres_maitrise.degres.length : 4), "nombre de degrés ≠ entrée du diplôme");
  G.epreuves.forEach((e) => {
    const ed = D.epreuves.find((x) => x.id === e.id);
    ok(!!ed, e.id + " : épreuve absente de " + G.diplome);
    if (!ed) return;
    const blocs = (ed.blocs || []).slice();
    Object.values(ed.blocs_par_option || {}).forEach((l) => l.forEach((b) => { if (!blocs.includes(b)) blocs.push(b); }));
    const attendues = D.competences.filter((c) => blocs.includes(c.bloc)).map((c) => c.code);
    e.criteres.forEach((c, i) => {
      if (e.type === "criteres_referentiel") ok(e.titre && e.note && e.descripteurs_officiels === false, e.id + " : critères du référentiel sans titre, note ou mention descripteurs_officiels: false");
      const nom = e.id + (e.situation ? " situation " + e.situation : "") + " critère " + (i + 1);
      ok(c.competence === null ? !!c.rubrique : attendues.includes(c.competence), nom + " : compétence « " + c.competence + " » hors des blocs de l'épreuve");
      ok(c.critere && c.indicateurs !== undefined, nom + " : critère manquant");
      ok(Array.isArray(c.descripteurs) && c.descripteurs.length === G.degres.length && c.descripteurs.every((d) => d && d.trim()), nom + " : " + G.degres.length + " descripteurs attendus");
    });
    e.__attendues = attendues;
  });
  // Couverture par épreuve (toutes situations confondues)
  [...new Set(G.epreuves.map((e) => e.id))].forEach((id) => {
    const parts = G.epreuves.filter((e) => e.id === id), att = parts[0].__attendues || [];
    att.forEach((code) => ok(parts.some((e) => e.criteres.some((c) => c.competence === code)), id + " : aucune ligne pour " + code));
  });
  const manquantes = D.epreuves.filter((e) => !G.epreuves.some((x) => x.id === e.id)).map((e) => e.id);
  if (manquantes.length) rem.push("épreuves pas encore saisies : " + manquantes.join(", "));
  console.log((err.length ? "❌ " : "✅ ") + f + " : " + n + " contrôles" + (err.length ? ", " + err.length + " erreur(s)\n  - " + err.join("\n  - ") : ", aucune erreur") + (rem.length ? "\n  remarques : " + rem.join(" ; ") : ""));
  if (err.length) ko++;
});
process.exit(ko ? 1 : 0);
