#!/usr/bin/env node
// Produit test/attendu.json : des résultats de référence calculés en JavaScript,
// que les tests Python comparent à leurs propres résultats (même graine → mêmes données).
"use strict";
const fs = require("node:fs");
const path = require("node:path");
const G = require("../gasy-data.js");

function cas() {
  const telephones = ["034 12 345 67", "+261 34 12 345 67", "00261341234567", "341234567",
    "+261 (0)32 11 222 33", "033.12.345.67", "0351234567", "037 99 000 11", "038-55-444-33",
    "039 12 345 67", "020 22 123 45", "0361234567", "+33612345678", "12345", "", "abc"];
  const g = G.creerGenerateur("méthodes");
  const methodes = {
    sexe: g.sexe(), prenomM: g.prenom("M"), prenomF: g.prenom("F"), prenom: g.prenom(),
    nom: g.nom(), nomComplet: g.nomComplet(), telephone: g.telephone(), telephoneOrange: g.telephone("Orange"),
    email: g.email(), district: g.district(), adresse: g.adresse(), montant: g.montant(),
    montant2: g.montant(5000, 20000, 500), date: g.date(), date2: g.date(2020, 2026)
  };
  const valeurs = [
    ["RAKOTO", "nom"], ["Rakotomalala", "nom"], ["Hery", "prenom"], ["RABE Soa", "nomComplet"],
    ["034 11 222 33", "telephone"], ["+261321234567", "telephone"], ["pas un numéro", "telephone"],
    ["hery@exemple.mg", "email"], ["Lot II M 85 Antsakaviro", "adresse"], ["450 000", "montant"],
    ["450000", "montant"], ["1 200 000 Ar", "montant"], ["-75 000", "montant"], ["1990-05-12", "date"],
    ["101 211 123 456", "masquer"], ["secret", "vider"], ["Antananarivo", "garder"], ["", "nom"]
  ];
  const anonymes = [];
  for (const secret of ["", "clé-2026", 42]) {
    for (const [v, t] of valeurs) anonymes.push({ valeur: v, type: t, secret, resultat: G.anonymiserValeur(v, t, secret) });
  }
  const csv = "Nom;Prénom;Téléphone;Salaire;Ville\r\nRAKOTO;Hery;034 11 222 33;450 000;Antsirabe\r\n" +
    "\"RABE; fils\";Soa;0321234567;1200000;\"Toamasina\r\nport\"\r\nRAKOTO;Hery;034 11 222 33;450 000;Antsirabe\r\n";
  return {
    empreintes: ["", "a", "Ambohimanarina", "Amoron'i Mania", "été", "マダガスカル"].map((t) => [t, G.empreinte(t)]),
    hasard: [1, 42, 4294967295, "graine"].map((s) => { const h = G.aleatoire(s); return [s, [h(), h(), h(), h(), h()]]; }),
    telephones: telephones.map((t) => G.analyserTelephone(t)),
    personnes: { "1": G.fauxPersonnes(5, 1), "42": G.fauxPersonnes(20, 42), "texte": G.fauxPersonnes(5, "texte") },
    methodes,
    anonymes,
    csv: { entree: csv, regles: { "Nom": "nom", "Prénom": "prenom", "Téléphone": "telephone", "Salaire": "montant" },
      secret: "s", sortie: G.anonymiserCsv(csv, { "Nom": "nom", "Prénom": "prenom", "Téléphone": "telephone", "Salaire": "montant" }, "s"),
      lu: G.lireCsv(csv) },
    colonnes: ["Nom", "Prénom", "Nom et prénom", "Téléphone", "Tel", "E-mail", "Adresse", "Salaire",
      "Date de naissance", "CIN", "Ville", "Contact", "Anarana"].map((c) => [c, G.devinerType(c)]),
    ariary: ["1 250 000 Ar", "1.250.000", "MGA 1,250,000", "1 250 000,00", "-5000", "300000 ariary"].map((t) => [t, G.lireAriary(t), G.formaterAriary(t)])
  };
}

const sortie = JSON.stringify(cas(), null, 2) + "\n";
const fichier = path.join(__dirname, "..", "test", "attendu.json");
if (process.argv.includes("--verifier")) {
  if (fs.readFileSync(fichier, "utf8") !== sortie) {
    console.error("test/attendu.json n'est pas à jour : lancez npm run attendu");
    process.exit(1);
  }
  console.log("test/attendu.json est à jour.");
} else {
  fs.writeFileSync(fichier, sortie);
  console.log("test/attendu.json écrit.");
}
