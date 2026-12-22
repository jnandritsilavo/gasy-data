"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const G = require("../gasy-data.js");

test("même graine → mêmes personnes, autre graine → autres personnes", () => {
  assert.deepEqual(G.fauxPersonnes(10, 42), G.fauxPersonnes(10, 42));
  assert.notDeepEqual(G.fauxPersonnes(10, 42), G.fauxPersonnes(10, 43));
});

test("les fausses personnes sont cohérentes", () => {
  for (const p of G.fauxPersonnes(200, "cohérence")) {
    assert.equal(G.estTelephoneValide(p.telephone, { mobileSeulement: true }), true, p.telephone);
    assert.match(p.email, /^[a-z0-9.]+@example\.(com|org|net)$/);
    assert.equal(G.trouverDistrict(p.district).region, p.region);
    assert.ok(p.adresse.endsWith(", " + p.district));
    assert.ok(G.donnees.prenoms[p.sexe].includes(p.prenom));
    assert.equal(p.nom, p.nom.toUpperCase());
    assert.ok(p.dateNaissance >= "1960-01-01" && p.dateNaissance <= "2005-12-31");
  }
});

test("le générateur respecte les bornes demandées", () => {
  const g = G.creerGenerateur(7);
  for (let i = 0; i < 300; i++) {
    const m = g.montant(5000, 20000, 500);
    assert.ok(m >= 5000 && m <= 20000 && m % 500 === 0, String(m));
    assert.ok(G.prefixes("Orange").includes(G.analyserTelephone(g.telephone("Orange")).prefixe));
    const d = g.date(2020, 2020);
    assert.ok(d.startsWith("2020-"));
  }
  assert.throws(() => g.montant(150, 160, 100), /vide/);
  assert.throws(() => g.telephone("Inconnu"), /Opérateur inconnu/);
});

test("l'anonymisation est stable et dépend de la clé", () => {
  const a = G.anonymiserValeur("RAKOTO", "nom", "clé");
  assert.equal(G.anonymiserValeur("rakoto ", "nom", "clé").toUpperCase(), a);
  assert.equal(a, a.toUpperCase());
  assert.equal(G.anonymiserValeur("034 11 222 33", "telephone", "k"), G.anonymiserValeur("+261341122233", "telephone", "k"));
  assert.ok(G.anonymiserValeur("034 11 222 33", "telephone", "k").startsWith("034 "));
  const differents = new Set(["a", "b", "c", "d", "e"].map((k) => G.anonymiserValeur("Hery", "prenom", k)));
  assert.ok(differents.size > 1);
});

test("chaque type d'anonymisation", () => {
  assert.equal(G.anonymiserValeur("101 211 123 456", "masquer", "k"), "1** *** *** ***");
  assert.equal(G.anonymiserValeur("Antsirabe", "vider", "k"), "");
  assert.equal(G.anonymiserValeur("Antsirabe", "garder", "k"), "Antsirabe");
  assert.equal(G.anonymiserValeur("", "nom", "k"), "");
  const m = G.lireAriary(G.anonymiserValeur("450 000", "montant", "k"));
  assert.ok(m >= 405000 && m <= 495000 && m % 100 === 0);
  assert.match(G.anonymiserValeur("450 000 Ar", "montant", "k"), /^\d{3} \d{3} Ar$/);
  assert.match(G.anonymiserValeur("450000", "montant", "k"), /^\d+$/);
  assert.match(G.anonymiserValeur("1990-05-12", "date", "k"), /^199\d-\d\d-\d\d$/);
  assert.throws(() => G.anonymiserValeur("12/05/1990", "date", "k"), /AAAA-MM-JJ/);
  assert.throws(() => G.anonymiserValeur("x", "inconnu", "k"), /inconnu/);
});

test("devine le type d'après le nom de colonne", () => {
  const cas = { "Nom": "nom", "Prénom": "prenom", "Nom et prénom": "nomComplet", "Téléphone": "telephone",
    "Tel": "telephone", "E-mail": "email", "Adresse": "adresse", "Salaire": "montant",
    "Date de naissance": "date", "CIN": "masquer", "Ville": "garder" };
  for (const [col, t] of Object.entries(cas)) assert.equal(G.devinerType(col), t, col);
});

test("CSV : guillemets, séparateur et retours à la ligne", () => {
  const t = G.lireCsv('\ufeffNom;Ville\r\n"RABE; fils";"Toamasina\r\nport"\r\nRAKOTO;Antsirabe\r\n');
  assert.equal(t.separateur, ";");
  assert.deepEqual(t.entetes, ["Nom", "Ville"]);
  assert.deepEqual(t.lignes, [["RABE; fils", "Toamasina\r\nport"], ["RAKOTO", "Antsirabe"]]);
  assert.equal(G.lireCsv("a,b\n1,2").separateur, ",");
  assert.equal(G.ecrireCsv(t.entetes, t.lignes, ";"), 'Nom;Ville\r\n"RABE; fils";"Toamasina\r\nport"\r\nRAKOTO;Antsirabe\r\n');
});

test("anonymise un CSV en gardant les liens entre lignes", () => {
  const entree = "Nom;Téléphone;Ville\nRAKOTO;034 11 222 33;Antsirabe\nRABE;032 12 345 67;Toamasina\nRAKOTO;034 11 222 33;Antsirabe\n";
  const sortie = G.lireCsv(G.anonymiserCsv(entree, { "Nom": "nom", "Téléphone": "telephone" }, "secret"));
  assert.deepEqual(sortie.lignes[0], sortie.lignes[2]);
  assert.notEqual(sortie.lignes[0][0], "RAKOTO");
  assert.equal(sortie.lignes[1][2], "Toamasina");
  assert.throws(() => G.anonymiserCsv(entree, { "Absente": "nom" }, "k"), /Colonne absente/);
});

test("les données de gasy-data.js sont celles de gasy_data/donnees.json", () => {
  const json = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "gasy_data", "donnees.json"), "utf8"));
  assert.deepEqual(G.donnees, json);
});

test("les résultats de référence (partagés avec Python) n'ont pas changé", () => {
  const { execFileSync } = require("node:child_process");
  execFileSync(process.execPath, [path.join(__dirname, "..", "scripts", "attendu.js"), "--verifier"]);
});
