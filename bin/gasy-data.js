#!/usr/bin/env node
"use strict";
const fs = require("node:fs");
const G = require("../gasy-data.js");

const AIDE = `gasy-data ${G.version} : données malgaches pour développeurs

Utilisation :
  gasy-data tel <numéro> [<numéro>...] [--json]   analyser des numéros (ou un par ligne sur l'entrée)
  gasy-data regions [<région>] [--json]           lister les régions, ou les districts d'une région
  gasy-data faux [-n 10] [--graine 2026] [--format csv|json] [-o fichier]
                                                  créer de fausses personnes
  gasy-data anonymiser <fichier.csv> [--regles "Nom=nom,Téléphone=telephone"]
                       [--cle secret] [-o sortie.csv]
                                                  anonymiser un fichier CSV

Types d'anonymisation : ${G.TYPES.join(", ")}
Sans --regles, le type de chaque colonne est deviné d'après son nom.`;

function lireOptions(args) {
  const o = { _: [] };
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === "--json") o.json = true;
    else if (a === "-n") o.n = args[++i];
    else if (a === "-o" || a === "--sortie") o.sortie = args[++i];
    else if (a === "--graine") o.graine = args[++i];
    else if (a === "--format") o.format = args[++i];
    else if (a === "--regles") o.regles = args[++i];
    else if (a === "--cle") o.cle = args[++i];
    else if (a === "-h" || a === "--aide" || a === "--help") o.aide = true;
    else if (a === "-v" || a === "--version") o.version = true;
    else if (a.startsWith("-") && a !== "-") throw new Error("Option inconnue : " + a);
    else o._.push(a);
  }
  return o;
}

function ecrire(texte, sortie) {
  if (sortie) fs.writeFileSync(sortie, texte);
  else process.stdout.write(texte);
}

function graineDe(valeur) {
  if (valeur == null) return 2026;
  return /^\d+$/.test(valeur) ? Number(valeur) : valeur;
}

function principal(args) {
  const o = lireOptions(args);
  const commande = o._.shift();
  if (o.version) { console.log(G.version); return 0; }
  if (o.aide || !commande) { console.log(AIDE); return commande || o.aide ? 0 : 1; }

  if (commande === "tel") {
    let numeros = o._;
    if (!numeros.length) numeros = fs.readFileSync(0, "utf8").split(/\r?\n/).filter((l) => l.trim());
    const resultats = numeros.map(G.analyserTelephone);
    if (o.json) { ecrire(JSON.stringify(resultats, null, 2) + "\n"); return 0; }
    for (const r of resultats) {
      console.log(r.valide
        ? `${r.saisie}\t${r.affichage}\t${r.international}\t${r.operateur || "fixe"}`
        : `${r.saisie}\tinvalide : ${r.raison}`);
    }
    return resultats.every((r) => r.valide) ? 0 : 2;
  }

  if (commande === "regions") {
    if (o._[0]) {
      const d = G.districts(o._.join(" "));
      if (o.json) ecrire(JSON.stringify(d, null, 2) + "\n");
      else d.forEach((x) => console.log(x.nom));
    } else {
      const r = G.regions();
      if (o.json) ecrire(JSON.stringify(r, null, 2) + "\n");
      else r.forEach((x) => console.log(`${x.nom}\t${x.province}\t${x.districts.length} districts`));
    }
    return 0;
  }

  if (commande === "faux") {
    const n = o.n == null ? 10 : Number(o.n);
    if (!Number.isInteger(n) || n < 0) throw new Error("-n doit être un nombre entier positif.");
    const personnes = G.fauxPersonnes(n, graineDe(o.graine));
    if ((o.format || "csv") === "json") {
      ecrire(JSON.stringify(personnes, null, 2) + "\n", o.sortie);
    } else if ((o.format || "csv") === "csv") {
      const entetes = ["nom", "prenom", "sexe", "dateNaissance", "telephone", "email", "adresse", "district", "region"];
      ecrire(G.ecrireCsv(entetes, personnes.map((p) => entetes.map((e) => p[e])), ";"), o.sortie);
    } else {
      throw new Error("Format inconnu : " + o.format);
    }
    return 0;
  }

  if (commande === "anonymiser") {
    const fichier = o._[0];
    if (!fichier) throw new Error("Indiquez le fichier CSV à anonymiser.");
    const texte = fs.readFileSync(fichier === "-" ? 0 : fichier, "utf8");
    let regles = {};
    if (o.regles) {
      for (const morceau of o.regles.split(",")) {
        const i = morceau.lastIndexOf("=");
        if (i < 1) throw new Error("Règle mal écrite : " + morceau + " (attendu Colonne=type)");
        regles[morceau.slice(0, i).trim()] = morceau.slice(i + 1).trim();
      }
    } else {
      for (const col of G.lireCsv(texte).entetes) {
        const t = G.devinerType(col);
        if (t !== "garder") regles[col] = t;
      }
      process.stderr.write("Règles devinées : " +
        (Object.entries(regles).map(([c, t]) => c + "=" + t).join(", ") || "aucune") + "\n");
    }
    if (o.cle == null) process.stderr.write("Attention : sans --cle, n'importe qui peut refaire le même remplacement.\n");
    ecrire(G.anonymiserCsv(texte, regles, o.cle == null ? "" : o.cle), o.sortie);
    return 0;
  }

  throw new Error("Commande inconnue : " + commande + " (voir gasy-data --aide)");
}

try {
  process.exitCode = principal(process.argv.slice(2));
} catch (e) {
  process.stderr.write("Erreur : " + e.message + "\n");
  process.exitCode = 1;
}
