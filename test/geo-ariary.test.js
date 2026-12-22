"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const G = require("../gasy-data.js");

test("24 régions et 114 districts, sans doublon", () => {
  const r = G.regions();
  assert.equal(r.length, 24);
  const d = G.districts();
  assert.equal(d.length, 114);
  assert.equal(new Set(d.map((x) => x.nom)).size, 114);
  assert.equal(new Set(r.map((x) => x.nom)).size, 24);
});

test("trouve une région ou un district quelle que soit l'écriture", () => {
  assert.equal(G.trouverRegion("amoroni mania").nom, "Amoron'i Mania");
  assert.equal(G.trouverRegion("HAUTE-MATSIATRA").nom, "Haute Matsiatra");
  assert.deepEqual(G.trouverDistrict("ambato-boeny"), { nom: "Ambato Boeny", region: "Boeny", province: "Mahajanga" });
  assert.equal(G.trouverDistrict("Antsirabe II").region, "Vakinankaratra");
  assert.equal(G.trouverDistrict("Paris"), null);
  assert.equal(G.districts("Itasy").length, 3);
  assert.throws(() => G.districts("Paris"), /Région inconnue/);
});

test("les régions renvoyées sont des copies", () => {
  G.regions()[0].districts.push("X");
  assert.equal(G.regions()[0].districts.includes("X"), false);
});

test("lit et écrit des montants en ariary", () => {
  assert.equal(G.lireAriary("1 250 000 Ar"), 1250000);
  assert.equal(G.lireAriary("1.250.000"), 1250000);
  assert.equal(G.lireAriary("MGA 1,250,000"), 1250000);
  assert.equal(G.lireAriary("1 250 000,00"), 1250000);
  assert.equal(G.lireAriary("300000 ariary"), 300000);
  assert.equal(G.lireAriary("-5 000"), -5000);
  assert.throws(() => G.lireAriary("mille"), /illisible/);
  assert.equal(G.formaterAriary(1250000), "1 250 000 Ar");
  assert.equal(G.formaterAriary(1250000, { symbole: "MGA" }), "1 250 000 MGA");
  assert.equal(G.formaterAriary(999, { symbole: "" }), "999");
  assert.equal(G.formaterAriary("-5000"), "-5 000 Ar");
});
