export type Operateur = "Orange" | "Airtel" | "Yas" | "Blueline" | null;

export interface TelephoneValide {
  valide: true;
  saisie: string;
  type: "mobile" | "fixe";
  operateur: Operateur;
  ancienNom: string | null;
  prefixe: string;
  national: string;
  international: string;
  affichage: string;
  affichageInternational: string;
}

export interface TelephoneInvalide {
  valide: false;
  saisie: unknown;
  raison: string;
}

export type FormatTelephone = "affichage" | "national" | "international" | "affichageInternational";

export interface Region {
  nom: string;
  province: string;
  districts: string[];
}

export interface District {
  nom: string;
  region: string;
  province: string;
}

export interface Personne {
  nom: string;
  prenom: string;
  sexe: "M" | "F";
  dateNaissance: string;
  telephone: string;
  email: string;
  adresse: string;
  district: string;
  region: string;
}

export interface Generateur {
  hasard(): number;
  sexe(): "M" | "F";
  prenom(sexe?: "M" | "F"): string;
  nom(): string;
  nomComplet(sexe?: "M" | "F"): string;
  telephone(operateur?: string): string;
  email(prenom?: string, nom?: string): string;
  district(): District;
  adresse(): string;
  montant(min?: number, max?: number, pas?: number): number;
  date(anneeMin?: number, anneeMax?: number): string;
  personne(): Personne;
  personnes(n: number): Personne[];
}

export type TypeAnonymisation =
  | "garder" | "nom" | "prenom" | "nomComplet" | "telephone" | "email"
  | "adresse" | "montant" | "date" | "masquer" | "vider";

export interface OptionsAnonymisation {
  variation?: number;
  decalageJours?: number;
  separateur?: string;
}

export interface TableauCsv {
  separateur: string;
  entetes: string[];
  lignes: string[][];
}

export const version: string;
export const donnees: Record<string, unknown>;
export const TYPES: TypeAnonymisation[];

export function analyserTelephone(saisie: unknown): TelephoneValide | TelephoneInvalide;
export function estTelephoneValide(saisie: unknown, options?: { mobileSeulement?: boolean }): boolean;
export function formaterTelephone(saisie: unknown, format?: FormatTelephone): string;
export function operateurDe(saisie: unknown): Operateur;
export function prefixes(operateur?: string): string[];

export function regions(): Region[];
export function trouverRegion(nom: string): Region | null;
export function districts(region?: string): District[];
export function trouverDistrict(nom: string): District | null;

export function formaterAriary(montant: number | string, options?: { symbole?: string; separateur?: string }): string;
export function lireAriary(texte: number | string): number;

export function creerGenerateur(graine?: number | string): Generateur;
export function fauxPersonnes(n?: number, graine?: number | string): Personne[];

export function anonymiserValeur(valeur: unknown, type: TypeAnonymisation, secret?: unknown, options?: OptionsAnonymisation): unknown;
export function anonymiserLignes<T>(lignes: T[], regles: Record<string | number, TypeAnonymisation>, secret?: unknown, options?: OptionsAnonymisation): T[];
export function anonymiserCsv(texte: string, regles: Record<string, TypeAnonymisation>, secret?: unknown, options?: OptionsAnonymisation): string;
export function devinerType(nomColonne: string): TypeAnonymisation;

export function lireCsv(texte: string, separateur?: string): TableauCsv;
export function ecrireCsv(entetes: string[], lignes: unknown[][], separateur?: string): string;

export function simplifier(texte: unknown): string;
export function cle(texte: unknown): string;
export function empreinte(texte: unknown): number;
export function aleatoire(graine?: number | string): () => number;
