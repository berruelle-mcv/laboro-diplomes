#!/usr/bin/env node
// ================================================
//   Génère le data/diplome.js d'une plateforme à partir d'une entrée de la bibliothèque.
//   On ne l'écrit JAMAIS à la main : il ne peut donc pas être en désaccord avec la bibliothèque.
//
//   node outils/generer-diplome.js --diplome bacpro-mcv --profils 1ere-AGEC,Term-AGEC [--banque PVOC] [--sortie chemin]
//   node outils/generer-diplome.js --reglages reglages-plateforme.json [--sortie chemin]
//        (réglages : { "id": …, "diplome": { "bibliotheque": "…", "profils": [ … ], "options_banque": [ … ] } })
//   --banque / options_banque (facultatif) : options gardées SANS profil d'élève, pour que
//        leurs missions restent dans la banque enseignant (cas de MCV aujourd'hui : PVOC).
//   Sans --sortie : écrit dans sortie/<diplome>--<profils>.js. N'écrase jamais un fichier
//   existant sans --remplacer.
//
//   Filtrage (profils retenus) :
//   - niveaux, options : ceux des profils retenus ;
//   - blocs : blocs sans option + blocs des options retenues ; compétences de ces blocs ;
//   - transversales : celles d'au moins un profil retenu ;
//   - paliers : un palier réservé à un niveau absent est retiré ;
//   - options des missions : « commun », options retenues, et valeurs qui ne sont pas des options ;
//   - épreuves : celles qui gardent au moins un bloc (blocs_par_option limité aux options retenues).
//   Le résultat est vérifié (mêmes contrôles que la bibliothèque) avant d'être écrit.
// ================================================
"use strict";
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { charger, verifier, afficher } = require("./diplome-commun");

function lireArgs(argv) {
  const a = {};
  for (let i = 0; i < argv.length; i++) {
    const k = argv[i];
    if (k === "--remplacer") a.remplacer = true;
    else if (k.startsWith("--")) a[k.slice(2)] = argv[++i];
  }
  return a;
}

function filtrer(B, idsProfils, optionsBanque) {
  optionsBanque = optionsBanque || [];
  const optInconnues = optionsBanque.filter((o) => !B.options.some((x) => x.id === o));
  if (optInconnues.length) throw new Error("option(s) de banque absente(s) de " + B.id + " : " + optInconnues.join(", "));
  const inconnus = idsProfils.filter((id) => !B.profils.some((p) => p.id === id));
  if (inconnus.length) throw new Error("profil(s) absent(s) de " + B.id + " : " + inconnus.join(", ") + " (proposés : " + B.profils.map((p) => p.id).join(", ") + ")");
  if (!idsProfils.length) throw new Error("aucun profil retenu");

  const profils = B.profils.filter((p) => idsProfils.includes(p.id));     // ordre de la bibliothèque
  const options = B.options.filter((o) => profils.some((p) => p.option === o.id) || optionsBanque.includes(o.id));
  const idsOptions = options.map((o) => o.id);
  const toutesOptions = B.options.map((o) => o.id);
  const niveaux = B.niveaux.filter((n) => profils.some((p) => p.niveau === n.id));
  const idsNiveaux = niveaux.map((n) => n.id);
  const blocs = B.blocs.filter((b) => !b.option || idsOptions.includes(b.option));
  const idsBlocs = blocs.map((b) => b.id);
  const competences = B.competences.filter((c) => idsBlocs.includes(c.bloc));
  const codes = competences.map((c) => c.code);
  const sous = {};
  Object.keys(B.sous_competences || {}).forEach((k) => { if (codes.includes(B.sous_competences[k])) sous[k] = B.sous_competences[k]; });
  const transversales = (B.transversales || [])
    .filter((t) => (t.profils || []).some((p) => idsProfils.includes(p)))
    .map((t) => Object.assign({}, t, { profils: t.profils.filter((p) => idsProfils.includes(p)) }));
  const reserve = {}, paliers = B.paliers.filter((p) => {
    const niv = (B.palier_reserve || {})[p];
    if (!niv) return true;
    if (idsNiveaux.includes(niv)) { reserve[p] = niv; return true; }
    return false;
  });
  const options_missions = B.options_missions.filter((v) => !toutesOptions.includes(v) || idsOptions.includes(v));
  const epreuves = B.epreuves.map((e) => {
    const e2 = Object.assign({}, e);
    e2.blocs = (e.blocs || []).filter((b) => idsBlocs.includes(b));
    if (e.blocs_par_option) {
      const bpo = {};
      Object.keys(e.blocs_par_option).forEach((o) => { if (idsOptions.includes(o)) bpo[o] = e.blocs_par_option[o].filter((b) => idsBlocs.includes(b)); });
      if (Object.keys(bpo).length) e2.blocs_par_option = bpo; else delete e2.blocs_par_option;
    }
    return e2;
  }).filter((e) => e.blocs.length || (e.blocs_par_option && Object.keys(e.blocs_par_option).length));

  return {
    id: B.id, nom: B.nom, version: B.version,
    niveaux, options, profils, blocs, competences,
    sous_competences: sous, transversales,
    ...(B.degres_maitrise ? { degres_maitrise: B.degres_maitrise } : {}),
    paliers, palier_reserve: reserve,
    options_missions, epreuves
  };
}

function ecrireJs(D, entete) {
  return entete + "const DIPLOME = " + JSON.stringify(D, null, 2) + ";\n";
}

function main() {
  const a = lireArgs(process.argv.slice(2));
  const liste = (v) => (v ? v.split(",").map((s) => s.trim()).filter(Boolean) : null);
  let nomDiplome = a.diplome, profils = liste(a.profils), banque = liste(a.banque) || [], plateforme = null;
  if (a.reglages) {
    const R = JSON.parse(fs.readFileSync(a.reglages, "utf8"));
    if (!R.diplome || !R.diplome.bibliotheque || !Array.isArray(R.diplome.profils)) throw new Error("réglages : « diplome.bibliotheque » et « diplome.profils » attendus");
    nomDiplome = R.diplome.bibliotheque; profils = R.diplome.profils; banque = R.diplome.options_banque || []; plateforme = R.id || null;
  }
  if (!nomDiplome || !profils) throw new Error("usage : --diplome <id> --profils <p1,p2> | --reglages <fichier.json>");
  if (!/^[a-z0-9-]+$/.test(nomDiplome)) throw new Error("nom de diplôme invalide : " + nomDiplome);

  const source = path.join(__dirname, "..", "diplomes", nomDiplome + ".js");
  const B = charger(source);
  const rB = verifier(B);
  if (rB.erreurs.length) { afficher("bibliothèque " + nomDiplome, rB); throw new Error("entrée de bibliothèque invalide : génération refusée"); }

  const D = filtrer(B, profils, banque);
  const r = verifier(D);
  afficher("diplome.js généré (" + profils.join(", ") + ")", r);
  if (r.erreurs.length) throw new Error("fichier généré invalide : rien n'est écrit");

  const empreinte = crypto.createHash("sha256").update(fs.readFileSync(source)).digest("hex").slice(0, 12);
  const entete =
    "// ================================================\n" +
    "//   " + D.nom + " — structure du diplôme" + (plateforme ? " (plateforme " + plateforme + ")" : "") + "\n" +
    "//   FICHIER GÉNÉRÉ — NE PAS MODIFIER À LA MAIN.\n" +
    "//   Source : laboro-diplomes/diplomes/" + nomDiplome + ".js, version " + B.version + " (sha256 " + empreinte + ")\n" +
    "//   Profils retenus : " + profils.join(", ") + (banque.length ? " ; options de la banque enseignant : " + banque.join(", ") : "") + "\n" +
    "//   Outil : laboro-diplomes/outils/generer-diplome.js\n" +
    "//   L'habillage (postes, messages, postures) est dans data/univers.js.\n" +
    "// ================================================\n";
  const sortie = a.sortie || path.join(__dirname, "..", "sortie", nomDiplome + "--" + profils.join("+") + (banque.length ? "--banque-" + banque.join("+") : "") + ".js");
  if (fs.existsSync(sortie) && !a.remplacer) throw new Error("« " + sortie + " » existe déjà (ajouter --remplacer pour l'écraser)");
  fs.mkdirSync(path.dirname(sortie), { recursive: true });
  fs.writeFileSync(sortie, ecrireJs(D, entete));
  console.log("→ écrit : " + sortie);
}

if (require.main === module) {
  try { main(); } catch (e) { console.error("❌ " + e.message); process.exit(1); }
}
module.exports = { filtrer };
