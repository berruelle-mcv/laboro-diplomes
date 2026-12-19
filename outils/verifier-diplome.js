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
  afficher(path.basename(f) + " (" + D.id + " " + D.version + ")", r);
  if (r.erreurs.length) ko++;
});
process.exit(ko ? 1 : 0);
