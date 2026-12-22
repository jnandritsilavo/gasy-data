# gasy-data

[![Tests](https://github.com/jnandritsilavo/gasy-data/actions/workflows/tests.yml/badge.svg)](https://github.com/jnandritsilavo/gasy-data/actions/workflows/tests.yml)
[![Licence MIT](https://img.shields.io/badge/licence-MIT-green.svg)](LICENSE)

**Les données malgaches dont un développeur a besoin, en JavaScript et en Python.**
Vérifier un numéro de téléphone et trouver son opérateur, retrouver une région ou un district,
lire un montant en ariary, créer de fausses données réalistes pour les tests, et anonymiser
un fichier avant de le donner à un prestataire.

*English version below.*

```text
$ gasy-data tel "+261 34 12 345 67" 0351234567 036
+261 34 12 345 67   034 12 345 67   +261341234567   Yas
0351234567          035 12 345 67   +261351234567   Airtel
036                 invalide : Un numéro malgache a 10 chiffres en comptant le 0 du début.
```

| Ce que vous voulez | JavaScript | Python |
|---|---|---|
| Vérifier un numéro | `analyserTelephone("034 12 345 67")` | `analyser_telephone("034 12 345 67")` |
| Le mettre en forme | `formaterTelephone(n, "international")` | `formater_telephone(n, "international")` |
| Connaître l'opérateur | `operateurDe(n)` → `"Yas"` | `operateur_de(n)` |
| Les districts d'une région | `districts("Itasy")` | `districts("Itasy")` |
| Lire un montant | `lireAriary("1 250 000 Ar")` → `1250000` | `lire_ariary("1 250 000 Ar")` |
| Écrire un montant | `formaterAriary(1250000)` → `"1 250 000 Ar"` | `formater_ariary(1250000)` |
| De fausses personnes | `fauxPersonnes(100, 42)` | `faux_personnes(100, 42)` |
| Anonymiser un CSV | `anonymiserCsv(texte, regles, cle)` | `anonymiser_csv(texte, regles, cle)` |

**Même graine, mêmes données** : `fauxPersonnes(100, 42)` en JavaScript et `faux_personnes(100, 42)`
en Python donnent exactement les mêmes 100 personnes. Le front et le back d'un projet peuvent
donc partager les mêmes jeux de test. Les tests le vérifient à chaque modification.

Aucune dépendance. Les données ne sont jamais envoyées nulle part.

---

## 1. Page web hors ligne

Ouvrez `index.html` dans un navigateur, directement depuis votre disque. Quatre onglets :

- **Numéros** : collez une liste, voyez lesquels sont valides, leur opérateur et leur forme
  internationale, puis copiez le tableau dans Excel ;
- **Régions et districts** : cherchez par nom, même mal écrit (« amoroni mania », « ambato-boeny ») ;
- **Fausses données** : créez de 1 à 10 000 personnes, téléchargez-les en CSV ou en JSON ;
- **Anonymiser un CSV** : choisissez le fichier, vérifiez le type proposé pour chaque colonne,
  donnez une clé secrète, téléchargez le fichier anonymisé. Le fichier ne quitte pas l'ordinateur.

## 2. JavaScript (navigateur et Node.js 18+)

```html
<script src="gasy-data.js"></script>
<script>
  GasyData.operateurDe("+261 32 11 222 33"); // "Orange"
</script>
```

```js
const G = require("gasy-data");          // ou : import { analyserTelephone } from "gasy-data";

G.analyserTelephone("+261 (0)34 12 345 67");
// { valide: true, type: "mobile", operateur: "Yas", ancienNom: "Telma", prefixe: "034",
//   national: "0341234567", international: "+261341234567",
//   affichage: "034 12 345 67", affichageInternational: "+261 34 12 345 67", ... }

G.analyserTelephone("036 12 345 67");     // { valide: false, raison: "Préfixe 036 inconnu." }
G.estTelephoneValide("020 22 123 45", { mobileSeulement: true }); // false
G.prefixes("Telma");                      // ["034", "038"]

G.trouverDistrict("antsirabe ii");        // { nom: "Antsirabe II", region: "Vakinankaratra", province: "Antananarivo" }
G.regions().length;                       // 24

const g = G.creerGenerateur(42);
g.nomComplet();                           // "RAJAONARISON Jean" (NOM puis prénom, comme sur les papiers officiels)
g.telephone("Airtel");                    // "033 …" ou "035 …"
g.montant(5000, 20000, 500);              // un multiple de 500 entre 5 000 et 20 000
G.fauxPersonnes(3, 42);                   // [{ nom, prenom, sexe, dateNaissance, telephone, email, adresse, district, region }, …]
```

## 3. Python (3.9+, testé automatiquement de 3.11 à 3.13)

```python
import gasy_data as G

G.analyser_telephone("00261 33 12 345 67")["operateur"]   # 'Airtel'
G.formater_telephone("0341234567", "international")       # '+261341234567'
G.districts("Boeny")[0]                                   # {'nom': 'Ambato Boeny', 'region': 'Boeny', ...}
G.faux_personnes(3, 42)                                   # les mêmes 3 personnes qu'en JavaScript
```

Les résultats gardent les mêmes noms de champs qu'en JavaScript (`dateNaissance`, `affichageInternational`…),
pour que les fichiers JSON soient identiques d'un langage à l'autre.

## 4. Anonymiser avant de partager

Avant de donner une copie de votre base à un prestataire, un stagiaire ou un collègue qui fait des tests,
remplacez les vraies données par des fausses :

```js
const sortie = G.anonymiserCsv(texte, {
  "Nom": "nom",
  "Prénom": "prenom",
  "Téléphone": "telephone",   // garde l'opérateur : un 034 reste un 034
  "Salaire": "montant",       // ±10 % et arrondi à 100 Ar
  "CIN": "masquer"            // 1** *** *** ***
}, "ma-clé-secrète");
```

- **La même valeur avec la même clé donne toujours le même résultat.** Un client présent dans
  deux fichiers garde le même faux nom : les liens entre tables restent bons.
- **Changez de clé** pour que personne ne puisse refaire le lien. Sans clé, n'importe qui
  qui connaît l'outil peut recalculer les remplacements.
- Types possibles : `garder`, `nom`, `prenom`, `nomComplet`, `telephone`, `email`, `adresse`,
  `montant`, `date` (AAAA-MM-JJ, décalée de ±30 jours), `masquer`, `vider`.
- `devinerType("Téléphone")` propose un type d'après le nom de la colonne.

Le CSV peut utiliser `;` (Excel en français) ou `,` : le séparateur est détecté,
les guillemets et les retours à la ligne dans les cellules sont gérés.

L'anonymisation réduit le risque, elle ne le supprime pas : une colonne laissée en clair
(ville, poste, date d'embauche) peut suffire à reconnaître quelqu'un. Vérifiez le fichier avant de l'envoyer.

## 5. En ligne de commande

Avec Node.js (`npx gasy-data …` ou `node bin/gasy-data.js …`) ou Python (`python -m gasy_data …`),
les mêmes commandes :

```text
gasy-data tel 0341234567 "+261 33 12 345 67"        analyser des numéros
gasy-data tel < numeros.txt                          un numéro par ligne
gasy-data regions                                    les 24 régions
gasy-data regions Vakinankaratra                     les districts d'une région
gasy-data faux -n 500 --graine 42 -o clients.csv     500 fausses personnes (ou --format json)
gasy-data anonymiser clients.csv --cle secret -o clients-anonyme.csv
gasy-data anonymiser clients.csv --regles "Nom=nom,Téléphone=telephone,CIN=masquer"
```

`tel` renvoie le code 2 si un numéro est invalide, pratique dans un script.

## Les données

| Préfixe | Opérateur |
|---|---|
| 032, 037 | Orange (037 depuis novembre 2023) |
| 033, 035 | Airtel (035 depuis juin 2026) |
| 034, 038 | Yas, ex-Telma (038 depuis janvier 2022) |
| 039 | Blueline |
| 020 | Téléphone fixe |

Un numéro malgache a 10 chiffres avec le 0 du début (`034 12 345 67`), soit `+261` suivi de 9 chiffres.

**Régions et districts** : 24 régions (dont Ambatosoa, la plus récente) et 114 districts,
avec l'ancienne province de chaque région, d'après Wikipédia (« Districts of Madagascar »), lu le 22 décembre 2026.

Les numéros, les régions et les listes de noms sont dans un seul fichier, `gasy_data/donnees.json`,
lu par Python et recopié dans `gasy-data.js` par `npm run construire`. Le découpage administratif
et les préfixes changent parfois : une correction se fait dans ce fichier.

**Fausses données** : 68 prénoms malgaches et français courants, 40 noms de famille, des adresses
de type « Lot II M 85, Ambohidratrimo ». Les e-mails utilisent `example.com`, `example.org` et
`example.net`, des domaines réservés aux exemples. Les numéros ont un préfixe réel et 7 chiffres
au hasard : ils peuvent exister, ne les appelez pas.

## Ce que gasy-data ne fait pas (encore)

- vérifier un numéro de CIN, de NIF ou de STAT : leurs règles officielles ne sont pas publiées
  de façon claire, et la carte d'identité biométrique change le format ;
- les communes et les fokontany ;
- dire si un numéro est vraiment attribué à quelqu'un (seul l'opérateur le sait).

## Développer

```bash
npm test                                   # tests JavaScript
python -m unittest discover -s tests -v    # tests Python, dont la comparaison avec JavaScript
npm run construire                         # après une modification de gasy_data/donnees.json
npm run attendu                            # après un changement voulu des résultats
```

`test/attendu.json` contient des résultats calculés en JavaScript ; les tests Python vérifient
qu'ils obtiennent exactement les mêmes.

---

## English

**Malagasy data for developers, in JavaScript and Python**, with no dependencies.

- **Phone numbers**: validate and format numbers written any way (`034 12 345 67`, `+261 34 12 345 67`,
  `00261…`), and get the operator (Orange 032/037, Airtel 033/035, Yas, formerly Telma, 034/038, Blueline 039, landline 020).
- **Regions and districts**: 24 regions and 114 districts, with forgiving search (`"amoroni mania"`).
- **Ariary amounts**: parse `"1 250 000 Ar"`, `"MGA 1,250,000"`; format `1250000` as `"1 250 000 Ar"`.
- **Fake data**: realistic Malagasy people (names, phones, emails on `example.com`, addresses, districts).
  The same seed gives the same data in JavaScript and Python.
- **Anonymisation**: replace names, phones, amounts and dates in a CSV with fake values. The same value
  with the same key always gives the same result, so links between tables survive.
- An **offline web page** (`index.html`) and a **command line tool** (`gasy-data tel | regions | faux | anonymiser`).

Function names are in French, like the rest of the project (`analyserTelephone` / `analyser_telephone`).

## Licence

MIT. Voir [LICENSE](LICENSE).
