#!/usr/bin/env node
// Vérifie une ou plusieurs entrées de la bibliothèque (ou des data/diplome.js de plateformes).
//   node outils/verifier-diplome.js                 → toutes les entrées de diplomes/
//   node outils/verifier-diplome.js fichier.js …    → les fichiers donnés
// Code de sortie 1 s'il y a au moins une erreur.
"use strict";
const fs = require("fs");
const path = require("path");
const { charger, verifier, afficher } = require("./diplome-commun");

let fichiers = process.argv.slice(2);
if (!fichiers.length) {
  const dossier = path.join(__dirname, "..", "diplomes");
  fichiers = fs.readdirSync(dossier).filter((f) => f.endsWith(".js")).map((f) => path.join(dossier, f));
}
let ko = 0;
fichiers.forEach((f) => {
  let D;
  try { D = charger(f); } catch (e) { console.log("❌ " + f + " : illisible (" + e.message + ")"); ko++; return; }
  const r = verifier(D);
  // Correspondances vers d'autres entrées de la bibliothèque : chaque code doit y exister.
  (D.blocs || []).forEach((b) => Object.keys(b.correspondances || {}).forEach((cible) => {
    const fc = path.join(path.dirname(f), cible + ".js");
    if (!fs.existsSync(fc)) { r.remarques.push("bloc " + b.id + " : entrée « " + cible + " » pas encore dans la bibliothèque (correspondances non contrôlées)"); return; }
    const C = charger(fc), codes = C.competences.map((c) => c.code);
    b.correspondances[cible].forEach((code) => { r.controles++; if (!codes.includes(code)) r.erreurs.push("bloc " + b.id + " : « " + code + " » absent de " + cible); });
  }));
  afficher(path.basename(f) + " (" + D.id + " " + D.version + ")", r);
  if (r.erreurs.length) ko++;
});
process.exit(ko ? 1 : 0);
