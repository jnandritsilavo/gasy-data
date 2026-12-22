"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const G = require("../gasy-data.js");

test("lit un numéro écrit de plusieurs façons", () => {
  for (const saisie of ["034 12 345 67", "+261 34 12 345 67", "00261341234567", "341234567",
    "+261 (0)34 12 345 67", "034.12.345.67", "034-12-345-67", "261341234567"]) {
    const a = G.analyserTelephone(saisie);
    assert.equal(a.valide, true, saisie);
    assert.equal(a.national, "0341234567");
    assert.equal(a.international, "+261341234567");
    assert.equal(a.affichage, "034 12 345 67");
    assert.equal(a.affichageInternational, "+261 34 12 345 67");
  }
});

test("reconnaît l'opérateur de chaque préfixe", () => {
  const attendu = { "032": "Orange", "037": "Orange", "033": "Airtel", "035": "Airtel",
    "034": "Yas", "038": "Yas", "039": "Blueline" };
  for (const [p, op] of Object.entries(attendu)) {
    assert.equal(G.operateurDe(p + "1234567"), op, p);
  }
  assert.equal(G.analyserTelephone("0341234567").ancienNom, "Telma");
  assert.equal(G.analyserTelephone("020 22 123 45").type, "fixe");
});

test("refuse les numéros faux avec une raison", () => {
  assert.match(G.analyserTelephone("0361234567").raison, /036 inconnu/);
  assert.match(G.analyserTelephone("+33612345678").raison, /\+261/);
  assert.match(G.analyserTelephone("12345").raison, /10 chiffres/);
  assert.match(G.analyserTelephone("034 abc").raison, /lettres/);
  assert.equal(G.analyserTelephone("").valide, false);
  assert.equal(G.analyserTelephone(null).valide, false);
});

test("valide et met en forme", () => {
  assert.equal(G.estTelephoneValide("032 11 222 33"), true);
  assert.equal(G.estTelephoneValide("020 22 123 45", { mobileSeulement: true }), false);
  assert.equal(G.formaterTelephone("0321122233", "international"), "+261321122233");
  assert.equal(G.formaterTelephone("+261321122233"), "032 11 222 33");
  assert.throws(() => G.formaterTelephone("123"), /10 chiffres/);
  assert.throws(() => G.formaterTelephone("0321122233", "autre"), /Format inconnu/);
});

test("liste les préfixes par opérateur, ancien nom compris", () => {
  assert.deepEqual(G.prefixes("Telma"), ["034", "038"]);
  assert.deepEqual(G.prefixes("yas"), ["034", "038"]);
  assert.deepEqual(G.prefixes("Orange"), ["032", "037"]);
  assert.deepEqual(G.prefixes("Airtel"), ["033", "035"]);
});
