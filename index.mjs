import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const lib = require("./gasy-data.js");

export const {
  version,
  donnees,
  analyserTelephone,
  estTelephoneValide,
  formaterTelephone,
  operateurDe,
  prefixes,
  regions,
  trouverRegion,
  districts,
  trouverDistrict,
  formaterAriary,
  lireAriary,
  creerGenerateur,
  fauxPersonnes,
  TYPES,
  anonymiserValeur,
  anonymiserLignes,
  anonymiserCsv,
  devinerType,
  lireCsv,
  ecrireCsv,
  simplifier,
  cle,
  empreinte,
  aleatoire
} = lib;

export default lib;
