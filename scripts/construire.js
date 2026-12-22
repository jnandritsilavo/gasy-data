#!/usr/bin/env node
// Recopie gasy_data/donnees.json (source unique) dans gasy-data.js.
"use strict";
const fs = require("node:fs");
const path = require("node:path");

const racine = path.join(__dirname, "..");
const donnees = JSON.parse(fs.readFileSync(path.join(racine, "gasy_data", "donnees.json"), "utf8"));
const fichier = path.join(racine, "gasy-data.js");
const source = fs.readFileSync(fichier, "utf8");
const debut = "/* DONNEES:DEBUT */";
const fin = "/* DONNEES:FIN */";
const i = source.indexOf(debut);
const j = source.indexOf(fin);
if (i < 0 || j < i) throw new Error("Marqueurs DONNEES introuvables dans gasy-data.js");
const bloc = debut + "\n  var DONNEES = " + JSON.stringify(donnees, null, 2).replace(/\n/g, "\n  ") + ";\n  ";
const nouveau = source.slice(0, i) + bloc + source.slice(j);
if (process.argv.includes("--verifier")) {
  if (nouveau !== source) {
    console.error("gasy-data.js n'est pas à jour : lancez npm run construire");
    process.exit(1);
  }
  console.log("gasy-data.js est à jour.");
} else {
  fs.writeFileSync(fichier, nouveau);
  console.log("Données recopiées dans gasy-data.js.");
}
