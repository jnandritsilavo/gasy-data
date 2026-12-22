/*!
 * gasy-data — valider, mettre en forme et inventer des données malgaches :
 * numéros de téléphone et opérateurs, régions et districts, montants en ariary,
 * fausses données de test et anonymisation de fichiers CSV.
 * Licence MIT.
 *
 * Ce fichier fonctionne tel quel :
 *   - dans un navigateur, avec <script src="gasy-data.js"> (balise script classique)
 *     (même ouvert hors ligne, depuis le disque) → objet global `GasyData` ;
 *   - dans Node.js, avec require("gasy-data") ou import.
 *
 * La même graine donne les mêmes résultats ici et dans la version Python.
 */
(function (racine, fabrique) {
  "use strict";
  if (typeof module === "object" && module.exports) {
    module.exports = fabrique();
  } else {
    racine.GasyData = fabrique();
  }
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  // Les données viennent de gasy_data/donnees.json (source unique, partagée
  // avec la version Python). Après une modification de ce fichier, lancez
  // `npm run construire` pour les recopier ici.
  /* DONNEES:DEBUT */
  var DONNEES = {
    "version": "2026-12-22",
    "sources": {
      "operateurs": "Wikipedia « Telephone numbers in Madagascar » ; Telma 038 (L'Express de Madagascar, 18/01/2022) ; Orange 037 (Newsmada, 03/11/2023) ; Airtel 035 (L'Express de Madagascar via AllAfrica, 29/06/2026)",
      "regions": "Wikipedia « Districts of Madagascar » (24 régions, 114 districts), lu le 22/12/2026"
    },
    "indicatif": "261",
    "prefixes": {
      "032": {
        "operateur": "Orange",
        "type": "mobile"
      },
      "033": {
        "operateur": "Airtel",
        "type": "mobile"
      },
      "034": {
        "operateur": "Yas",
        "ancienNom": "Telma",
        "type": "mobile"
      },
      "035": {
        "operateur": "Airtel",
        "type": "mobile"
      },
      "037": {
        "operateur": "Orange",
        "type": "mobile"
      },
      "038": {
        "operateur": "Yas",
        "ancienNom": "Telma",
        "type": "mobile"
      },
      "039": {
        "operateur": "Blueline",
        "type": "mobile"
      },
      "020": {
        "operateur": null,
        "type": "fixe"
      }
    },
    "regions": [
      {
        "nom": "Alaotra-Mangoro",
        "province": "Toamasina",
        "districts": [
          "Ambatondrazaka",
          "Amparafaravola",
          "Andilamena",
          "Anosibe An'ala",
          "Moramanga"
        ]
      },
      {
        "nom": "Amoron'i Mania",
        "province": "Fianarantsoa",
        "districts": [
          "Ambatofinandrahana",
          "Ambositra",
          "Fandriana",
          "Manandriana"
        ]
      },
      {
        "nom": "Analamanga",
        "province": "Antananarivo",
        "districts": [
          "Ambohidratrimo",
          "Andramasina",
          "Anjozorobe",
          "Ankazobe",
          "Antananarivo Atsimondrano",
          "Antananarivo Avaradrano",
          "Antananarivo Renivohitra",
          "Manjakandriana"
        ]
      },
      {
        "nom": "Analanjirofo",
        "province": "Toamasina",
        "districts": [
          "Fenoarivo Atsinanana",
          "Nosy Boraha",
          "Soanierana Ivongo",
          "Vavatenina"
        ]
      },
      {
        "nom": "Androy",
        "province": "Toliara",
        "districts": [
          "Ambovombe Androy",
          "Bekily",
          "Beloha",
          "Tsihombe"
        ]
      },
      {
        "nom": "Anosy",
        "province": "Toliara",
        "districts": [
          "Amboasary Atsimo",
          "Betroka",
          "Taolagnaro"
        ]
      },
      {
        "nom": "Atsimo-Andrefana",
        "province": "Toliara",
        "districts": [
          "Ampanihy",
          "Ankazoabo Atsimo",
          "Benenitra",
          "Beroroha",
          "Betioky Atsimo",
          "Morombe",
          "Sakaraha",
          "Toliara I",
          "Toliara II"
        ]
      },
      {
        "nom": "Atsimo-Atsinanana",
        "province": "Fianarantsoa",
        "districts": [
          "Befotaka",
          "Farafangana",
          "Midongy Atsimo",
          "Vangaindrano",
          "Vondrozo"
        ]
      },
      {
        "nom": "Atsinanana",
        "province": "Toamasina",
        "districts": [
          "Antanambao Manampotsy",
          "Mahanoro",
          "Marolambo",
          "Toamasina I",
          "Toamasina II",
          "Vatomandry",
          "Vohibinany"
        ]
      },
      {
        "nom": "Ambatosoa",
        "province": "Toamasina",
        "districts": [
          "Mananara Avaratra",
          "Maroantsetra"
        ]
      },
      {
        "nom": "Betsiboka",
        "province": "Mahajanga",
        "districts": [
          "Kandreho",
          "Maevatanana",
          "Tsaratanana"
        ]
      },
      {
        "nom": "Boeny",
        "province": "Mahajanga",
        "districts": [
          "Ambato Boeny",
          "Mahajanga I",
          "Mahajanga II",
          "Marovoay",
          "Mitsinjo",
          "Soalala"
        ]
      },
      {
        "nom": "Bongolava",
        "province": "Antananarivo",
        "districts": [
          "Fenoarivo Afovoany",
          "Tsiroanomandidy"
        ]
      },
      {
        "nom": "Diana",
        "province": "Antsiranana",
        "districts": [
          "Ambanja",
          "Ambilobe",
          "Antsiranana I",
          "Antsiranana II",
          "Nosy Be"
        ]
      },
      {
        "nom": "Fitovinany",
        "province": "Fianarantsoa",
        "districts": [
          "Ikongo",
          "Manakara Atsimo",
          "Vohipeno"
        ]
      },
      {
        "nom": "Haute Matsiatra",
        "province": "Fianarantsoa",
        "districts": [
          "Ambalavao",
          "Ambohimahasoa",
          "Fianarantsoa I",
          "Ikalamavony",
          "Isandra",
          "Lalangina",
          "Vohibato"
        ]
      },
      {
        "nom": "Ihorombe",
        "province": "Fianarantsoa",
        "districts": [
          "Iakora",
          "Ihosy",
          "Ivohibe"
        ]
      },
      {
        "nom": "Itasy",
        "province": "Antananarivo",
        "districts": [
          "Arivonimamo",
          "Miarinarivo",
          "Soavinandriana"
        ]
      },
      {
        "nom": "Melaky",
        "province": "Mahajanga",
        "districts": [
          "Ambatomainty",
          "Antsalova",
          "Besalampy",
          "Maintirano",
          "Morafenobe"
        ]
      },
      {
        "nom": "Menabe",
        "province": "Toliara",
        "districts": [
          "Belon'i Tsiribihina",
          "Mahabo",
          "Manja",
          "Miandrivazo",
          "Morondava"
        ]
      },
      {
        "nom": "Sava",
        "province": "Antsiranana",
        "districts": [
          "Andapa",
          "Antalaha",
          "Sambava",
          "Vohemar"
        ]
      },
      {
        "nom": "Sofia",
        "province": "Mahajanga",
        "districts": [
          "Analalava",
          "Antsohihy",
          "Bealanana",
          "Befandriana Avaratra",
          "Boriziny Vaovao",
          "Mampikony",
          "Mandritsara"
        ]
      },
      {
        "nom": "Vakinankaratra",
        "province": "Antananarivo",
        "districts": [
          "Ambatolampy",
          "Antanifotsy",
          "Antsirabe I",
          "Antsirabe II",
          "Betafo",
          "Faratsiho",
          "Mandoto"
        ]
      },
      {
        "nom": "Vatovavy",
        "province": "Fianarantsoa",
        "districts": [
          "Ifanadiana",
          "Mananjary",
          "Nosy Varika"
        ]
      }
    ],
    "prenoms": {
      "M": [
        "Andry",
        "Haja",
        "Hery",
        "Heriniaina",
        "Fanomezantsoa",
        "Faneva",
        "Feno",
        "Fetra",
        "Fidy",
        "Jery",
        "Mahery",
        "Mamy",
        "Manitra",
        "Mbola",
        "Naina",
        "Rado",
        "Rija",
        "Rindra",
        "Sitraka",
        "Solofo",
        "Tahina",
        "Tojo",
        "Toky",
        "Tsilavina",
        "Tsiry",
        "Zo",
        "Ando",
        "Njaka",
        "Mamitiana",
        "Vonjy",
        "Jean",
        "Patrick",
        "Eric",
        "Thierry"
      ],
      "F": [
        "Aina",
        "Bodo",
        "Domoina",
        "Fanja",
        "Faniry",
        "Fara",
        "Fenosoa",
        "Fitia",
        "Hanitra",
        "Hanta",
        "Holy",
        "Kanto",
        "Lalao",
        "Malala",
        "Mialy",
        "Mihaja",
        "Miora",
        "Nirina",
        "Nomena",
        "Noro",
        "Onja",
        "Ravo",
        "Sarobidy",
        "Soa",
        "Tahiry",
        "Tsiky",
        "Vola",
        "Volana",
        "Voahirana",
        "Hasina",
        "Marie",
        "Christine",
        "Nathalie",
        "Hortense"
      ]
    },
    "noms": [
      "Rakoto",
      "Rabe",
      "Rasoa",
      "Rakotomalala",
      "Rakotondrabe",
      "Rakotoarisoa",
      "Rakotonirina",
      "Rakotovao",
      "Rakotozafy",
      "Randrianarivelo",
      "Randriamampionona",
      "Randrianasolo",
      "Randriamanantena",
      "Randriambololona",
      "Rasolofonirina",
      "Rasoanaivo",
      "Rasolondraibe",
      "Razafindrakoto",
      "Razafimahatratra",
      "Razafindrabe",
      "Razanamparany",
      "Rabearivelo",
      "Ravelojaona",
      "Ravelonarivo",
      "Rajaonarison",
      "Rajaonarivelo",
      "Ratsimbazafy",
      "Ramaroson",
      "Rafanomezantsoa",
      "Andrianjafy",
      "Andriamanalina",
      "Andrianarisoa",
      "Rahelimalala",
      "Rahaingo",
      "Ranaivoson",
      "Ramiandrisoa",
      "Rabemanana",
      "Rasamimanana",
      "Ralambomanana",
      "Rakotobe"
    ],
    "domainesEmail": [
      "example.com",
      "example.org",
      "example.net"
    ]
  };
  /* DONNEES:FIN */

  // ---------------------------------------------------------------------------
  // Outils communs
  // ---------------------------------------------------------------------------

  function erreur(message) {
    var e = new TypeError(message);
    e.name = "GasyDataError";
    return e;
  }

  /** Minuscules, sans accents, tirets, apostrophes et espaces multiples. */
  function simplifier(texte) {
    return String(texte == null ? "" : texte)
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[\u2019'`\-_.]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  /** Clé de recherche : `simplifier` sans aucun espace ni signe
   *  (« Amoron'i Mania » = « amoroni mania » = « AMORONIMANIA »). */
  function cle(texte) {
    return simplifier(texte).replace(/[^a-z0-9]/g, "");
  }

  function octetsUtf8(texte) {
    var s = String(texte).normalize("NFC");
    if (typeof TextEncoder !== "undefined") return new TextEncoder().encode(s);
    var r = [];
    var u = unescape(encodeURIComponent(s));
    for (var i = 0; i < u.length; i++) r.push(u.charCodeAt(i));
    return r;
  }

  /** Empreinte FNV-1a 32 bits d'un texte (UTF-8, forme NFC). */
  function empreinte(texte) {
    var h = 0x811c9dc5;
    var o = octetsUtf8(texte);
    for (var i = 0; i < o.length; i++) {
      h ^= o[i];
      h = Math.imul(h, 0x01000193) >>> 0;
    }
    return h >>> 0;
  }

  /** Générateur pseudo-aléatoire mulberry32 : renvoie une fonction → [0, 1[. */
  function aleatoire(graine) {
    var a = typeof graine === "number" && isFinite(graine)
      ? (graine >>> 0)
      : empreinte(graine == null ? "" : String(graine));
    return function () {
      a = (a + 0x6d2b79f5) >>> 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a) >>> 0;
      t = ((t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t) >>> 0;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // ---------------------------------------------------------------------------
  // Téléphone
  // ---------------------------------------------------------------------------

  function invalide(saisie, raison) {
    return { valide: false, saisie: saisie, raison: raison };
  }

  /**
   * Analyse un numéro malgache écrit n'importe comment :
   * "034 12 345 67", "+261 34 12 345 67", "00261341234567", "341234567",
   * "+261 (0)34 12 345 67", "034.12.345.67".
   */
  function analyserTelephone(saisie) {
    if (saisie == null) return invalide(saisie, "Numéro vide.");
    var brut = String(saisie).trim();
    if (!brut) return invalide(saisie, "Numéro vide.");
    if (/[a-z]/i.test(brut)) return invalide(saisie, "Le numéro contient des lettres.");
    var plus = brut.charAt(0) === "+";
    var chiffres = brut.replace(/\(0\)/g, "").replace(/\D/g, "");
    var national;
    if (chiffres.indexOf("00261") === 0) {
      national = chiffres.slice(5);
    } else if (chiffres.indexOf("261") === 0 && (plus || chiffres.length >= 12)) {
      national = chiffres.slice(3);
    } else if (plus) {
      return invalide(saisie, "Ce n'est pas un numéro de Madagascar (+261).");
    } else {
      national = chiffres;
    }
    if (national.length === 10 && national.charAt(0) === "0") national = national.slice(1);
    if (national.length !== 9) {
      return invalide(saisie, "Un numéro malgache a 10 chiffres en comptant le 0 du début.");
    }
    var prefixe = "0" + national.slice(0, 2);
    var info = DONNEES.prefixes[prefixe];
    if (!info) return invalide(saisie, "Préfixe " + prefixe + " inconnu.");
    var n = "0" + national;
    return {
      valide: true,
      saisie: saisie,
      type: info.type,
      operateur: info.operateur,
      ancienNom: info.ancienNom || null,
      prefixe: prefixe,
      national: n,
      international: "+261" + national,
      affichage: n.slice(0, 3) + " " + n.slice(3, 5) + " " + n.slice(5, 8) + " " + n.slice(8),
      affichageInternational: "+261 " + national.slice(0, 2) + " " + national.slice(2, 4) +
        " " + national.slice(4, 7) + " " + national.slice(7)
    };
  }

  function estTelephoneValide(saisie, options) {
    var a = analyserTelephone(saisie);
    if (!a.valide) return false;
    if (options && options.mobileSeulement && a.type !== "mobile") return false;
    return true;
  }

  /** Formats : "affichage" (034 12 345 67), "national" (0341234567),
   *  "international" (+261341234567), "affichageInternational". */
  function formaterTelephone(saisie, format) {
    var a = analyserTelephone(saisie);
    if (!a.valide) throw erreur(a.raison);
    var f = format || "affichage";
    if (!(f in { affichage: 1, national: 1, international: 1, affichageInternational: 1 })) {
      throw erreur("Format inconnu : " + f);
    }
    return a[f];
  }

  function operateurDe(saisie) {
    var a = analyserTelephone(saisie);
    return a.valide ? a.operateur : null;
  }

  /** Préfixes connus, éventuellement filtrés par opérateur (« Yas » ou « Telma »). */
  function prefixes(operateur) {
    var cible = operateur ? cle(operateur) : null;
    return Object.keys(DONNEES.prefixes).sort().filter(function (p) {
      var i = DONNEES.prefixes[p];
      if (!cible) return true;
      return cle(i.operateur) === cible || cle(i.ancienNom) === cible;
    });
  }

  // ---------------------------------------------------------------------------
  // Régions et districts
  // ---------------------------------------------------------------------------

  function copieRegion(r) {
    return { nom: r.nom, province: r.province, districts: r.districts.slice() };
  }

  function regions() {
    return DONNEES.regions.map(copieRegion);
  }

  function trouverRegion(nom) {
    var c = cle(nom);
    for (var i = 0; i < DONNEES.regions.length; i++) {
      if (cle(DONNEES.regions[i].nom) === c) return copieRegion(DONNEES.regions[i]);
    }
    return null;
  }

  /** Tous les districts, ou ceux d'une région : [{ nom, region, province }]. */
  function districts(region) {
    var liste = [];
    var cible = region ? cle(region) : null;
    DONNEES.regions.forEach(function (r) {
      if (cible && cle(r.nom) !== cible) return;
      r.districts.forEach(function (d) {
        liste.push({ nom: d, region: r.nom, province: r.province });
      });
    });
    if (cible && !liste.length) throw erreur("Région inconnue : " + region);
    return liste;
  }

  function trouverDistrict(nom) {
    var c = cle(nom);
    var tous = districts();
    for (var i = 0; i < tous.length; i++) {
      if (cle(tous[i].nom) === c) return tous[i];
    }
    return null;
  }

  // ---------------------------------------------------------------------------
  // Montants en ariary
  // ---------------------------------------------------------------------------

  /** 1250000 → "1 250 000 Ar". Options : { symbole: "Ar" | "MGA" | "", separateur: " " }. */
  function formaterAriary(montant, options) {
    var o = options || {};
    var n = typeof montant === "number" ? montant : lireAriary(montant);
    if (!isFinite(n)) throw erreur("Montant invalide.");
    var negatif = n < 0;
    var entier = String(Math.round(Math.abs(n)));
    var sep = o.separateur == null ? " " : o.separateur;
    var groupes = entier.replace(/\B(?=(\d{3})+(?!\d))/g, sep);
    var symbole = o.symbole == null ? "Ar" : o.symbole;
    return (negatif ? "-" : "") + groupes + (symbole ? " " + symbole : "");
  }

  /** "1 250 000 Ar", "1.250.000", "MGA 1,250,000", "1 250 000,00" → 1250000. */
  function lireAriary(texte) {
    if (typeof texte === "number") return texte;
    var s = String(texte == null ? "" : texte).trim();
    s = s.replace(/^(mga|ar)\.?\s*/i, "").replace(/\s*(ariary|mga|ar)\.?$/i, "");
    var negatif = /^-/.test(s);
    s = s.replace(/^-/, "").replace(/[\s\u00a0\u202f]/g, "");
    s = s.replace(/[.,]00$/, "");
    if (!/^\d{1,3}([.,]?\d{3})*$/.test(s) && !/^\d+$/.test(s)) {
      throw erreur("Montant illisible : " + texte);
    }
    var n = Number(s.replace(/[.,]/g, ""));
    return negatif ? -n : n;
  }

  // ---------------------------------------------------------------------------
  // Fausses données
  // ---------------------------------------------------------------------------

  function choisir(hasard, liste) {
    return liste[Math.floor(hasard() * liste.length)];
  }

  function entierEntre(hasard, min, max) {
    return min + Math.floor(hasard() * (max - min + 1));
  }

  function chiffres(hasard, n) {
    var s = "";
    for (var i = 0; i < n; i++) s += String(Math.floor(hasard() * 10));
    return s;
  }

  function sansAccents(texte) {
    return String(texte).normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }

  function deux(n) {
    return (n < 10 ? "0" : "") + n;
  }

  /**
   * Crée un générateur de fausses données. Même graine → mêmes données,
   * en JavaScript comme en Python.
   */
  function creerGenerateur(graine) {
    var hasard = aleatoire(graine == null ? 2026 : graine);
    var mobiles = prefixes().filter(function (p) {
      return DONNEES.prefixes[p].type === "mobile";
    });
    var tousDistricts = districts();
    var prenomsTous = DONNEES.prenoms.M.concat(DONNEES.prenoms.F);

    /** Adresse de type « Lot II M 85, Ambohidratrimo ». */
    function adresseDans(lieu) {
      return "Lot " + choisir(hasard, ["I", "II", "III", "IV", "V", "VI"]) + " " +
        choisir(hasard, ["A", "B", "C", "D", "E", "F", "G", "H", "J", "K", "M"]) + " " +
        entierEntre(hasard, 1, 199) + ", " + lieu;
    }

    var g = {
      hasard: hasard,
      sexe: function () {
        return hasard() < 0.5 ? "M" : "F";
      },
      prenom: function (sexe) {
        if (sexe === "M" || sexe === "F") return choisir(hasard, DONNEES.prenoms[sexe]);
        return choisir(hasard, prenomsTous);
      },
      nom: function () {
        return choisir(hasard, DONNEES.noms);
      },
      /** Ordre malgache des papiers officiels : NOM en majuscules, puis prénom. */
      nomComplet: function (sexe) {
        var nom = g.nom();
        return nom.toUpperCase() + " " + g.prenom(sexe);
      },
      telephone: function (operateur) {
        var liste = operateur ? prefixes(operateur) : mobiles;
        if (!liste.length) throw erreur("Opérateur inconnu : " + operateur);
        var p = choisir(hasard, liste);
        return formaterTelephone(p + chiffres(hasard, 7), "affichage");
      },
      email: function (prenom, nom) {
        var p = prenom || g.prenom();
        var n = nom || g.nom();
        var local = (sansAccents(p) + "." + sansAccents(n)).toLowerCase().replace(/[^a-z0-9.]/g, "");
        return local + entierEntre(hasard, 1, 99) + "@" + choisir(hasard, DONNEES.domainesEmail);
      },
      district: function () {
        var d = choisir(hasard, tousDistricts);
        return { nom: d.nom, region: d.region, province: d.province };
      },
      adresse: function () {
        return adresseDans(g.district().nom);
      },
      /** Montant arrondi à `pas` ariary (100 par défaut). */
      montant: function (min, max, pas) {
        var a = min == null ? 1000 : min;
        var b = max == null ? 1000000 : max;
        var s = pas || 100;
        var bas = Math.ceil(a / s);
        var haut = Math.floor(b / s);
        if (haut < bas) throw erreur("Intervalle de montant vide.");
        return entierEntre(hasard, bas, haut) * s;
      },
      /** Date ISO (AAAA-MM-JJ) entre deux années incluses. */
      date: function (anneeMin, anneeMax) {
        var debut = Date.UTC(anneeMin == null ? 1960 : anneeMin, 0, 1);
        var fin = Date.UTC(anneeMax == null ? 2005 : anneeMax, 11, 31);
        var jours = Math.round((fin - debut) / 86400000);
        var d = new Date(debut + entierEntre(hasard, 0, jours) * 86400000);
        return d.getUTCFullYear() + "-" + deux(d.getUTCMonth() + 1) + "-" + deux(d.getUTCDate());
      },
      personne: function () {
        var sexe = g.sexe();
        var prenom = g.prenom(sexe);
        var nom = g.nom();
        var lieu = g.district();
        return {
          nom: nom.toUpperCase(),
          prenom: prenom,
          sexe: sexe,
          dateNaissance: g.date(1960, 2005),
          telephone: g.telephone(),
          email: g.email(prenom, nom),
          adresse: adresseDans(lieu.nom),
          district: lieu.nom,
          region: lieu.region
        };
      },
      personnes: function (n) {
        var liste = [];
        for (var i = 0; i < n; i++) liste.push(g.personne());
        return liste;
      }
    };
    return g;
  }

  function fauxPersonnes(n, graine) {
    return creerGenerateur(graine).personnes(n == null ? 10 : n);
  }

  // ---------------------------------------------------------------------------
  // Anonymisation
  // ---------------------------------------------------------------------------

  var TYPES = ["garder", "nom", "prenom", "nomComplet", "telephone", "email",
    "adresse", "montant", "date", "masquer", "vider"];

  /**
   * Remplace une valeur par une fausse valeur. La même valeur avec la même
   * clé donne toujours le même résultat : les liens entre tables restent bons.
   * Options : { variation: 0.1 } pour les montants (±10 %),
   *           { decalageJours: 30 } pour les dates (±30 jours).
   */
  function anonymiserValeur(valeur, type, secret, options) {
    var o = options || {};
    if (TYPES.indexOf(type) < 0) throw erreur("Type d'anonymisation inconnu : " + type);
    if (type === "garder") return valeur;
    if (valeur == null || String(valeur).trim() === "") return valeur == null ? valeur : "";
    if (type === "vider") return "";
    var texte = String(valeur).trim();
    if (type === "masquer") {
      return texte.charAt(0) + texte.slice(1).replace(/\S/g, "*");
    }
    var base = type === "telephone" ? (analyserTelephone(texte).national || texte) : simplifier(texte);
    var g = creerGenerateur(String(secret == null ? "" : secret) + "\u0000" + type + "\u0000" + base);
    switch (type) {
      case "nom":
        return /^[^a-z]*$/.test(texte) ? g.nom().toUpperCase() : g.nom();
      case "prenom":
        return g.prenom();
      case "nomComplet":
        return g.nomComplet();
      case "email":
        return g.email();
      case "adresse":
        return g.adresse();
      case "telephone": {
        var a = analyserTelephone(texte);
        var p = a.valide && a.type === "mobile" ? a.prefixe : choisir(g.hasard, prefixes().filter(function (x) {
          return DONNEES.prefixes[x].type === "mobile";
        }));
        return formaterTelephone(p + chiffres(g.hasard, 7), "affichage");
      }
      case "montant": {
        var m = lireAriary(texte);
        var v = o.variation == null ? 0.1 : o.variation;
        var facteur = 1 - v + 2 * v * g.hasard();
        var resultat = Math.round((m * facteur) / 100) * 100;
        // Garde la forme d'origine : espaces de milliers et symbole.
        var groupe = /\d[ \u00a0\u202f]\d{3}/.test(texte);
        var symbole = /(^|\s)(ar|ariary|mga)\.?$/i.exec(texte);
        return formaterAriary(resultat, {
          separateur: groupe ? " " : "",
          symbole: symbole ? symbole[2] : ""
        });
      }
      case "date": {
        var r = /^(\d{4})-(\d{2})-(\d{2})$/.exec(texte);
        if (!r) throw erreur("Date attendue au format AAAA-MM-JJ : " + texte);
        var j = o.decalageJours == null ? 30 : o.decalageJours;
        var decalage = entierEntre(g.hasard, -j, j);
        var d = new Date(Date.UTC(+r[1], +r[2] - 1, +r[3]) + decalage * 86400000);
        return d.getUTCFullYear() + "-" + deux(d.getUTCMonth() + 1) + "-" + deux(d.getUTCDate());
      }
    }
    return valeur;
  }

  /** Propose un type d'anonymisation d'après le nom de la colonne. */
  function devinerType(nomColonne) {
    var c = simplifier(nomColonne);
    if (/(^| )(tel|telephone|phone|mobile|portable|contact|numero tel)( |$)/.test(c)) return "telephone";
    if (/mail/.test(c)) return "email";
    if (/(nom complet|full ?name|nom et prenom|nom prenom|anarana feno)/.test(c)) return "nomComplet";
    if (/(prenom|first ?name|anarana fanampiny)/.test(c)) return "prenom";
    if (/(^| )(nom|name|anarana|last ?name|surname)( |$)/.test(c)) return "nom";
    if (/(adresse|address|lot|domicile|fonenana)/.test(c)) return "adresse";
    if (/(montant|salaire|solde|amount|prix|vola|total)/.test(c)) return "montant";
    if (/(naissance|birth|date de)/.test(c)) return "date";
    if (/(cin|nif|stat|passeport|iban|rib|compte|password|mot de passe)/.test(c)) return "masquer";
    return "garder";
  }

  /**
   * Anonymise un tableau de lignes (objets ou tableaux).
   * `regles` : { colonne: type } pour des objets, { indice: type } pour des tableaux.
   */
  function anonymiserLignes(lignes, regles, secret, options) {
    return lignes.map(function (ligne) {
      var copie = Array.isArray(ligne) ? ligne.slice() : Object.assign({}, ligne);
      Object.keys(regles).forEach(function (col) {
        if (col in copie) copie[col] = anonymiserValeur(copie[col], regles[col], secret, options);
      });
      return copie;
    });
  }

  // ---------------------------------------------------------------------------
  // CSV (séparateur ; ou , détecté, guillemets, retours à la ligne)
  // ---------------------------------------------------------------------------

  function detecterSeparateur(texte) {
    var premiere = texte.split(/\r?\n/)[0] || "";
    var comptes = { ";": 0, ",": 0, "\t": 0 };
    var dansGuillemets = false;
    for (var i = 0; i < premiere.length; i++) {
      var c = premiere.charAt(i);
      if (c === '"') dansGuillemets = !dansGuillemets;
      else if (!dansGuillemets && c in comptes) comptes[c]++;
    }
    if (comptes[";"] >= comptes[","] && comptes[";"] >= comptes["\t"] && comptes[";"] > 0) return ";";
    if (comptes["\t"] > comptes[","]) return "\t";
    return ",";
  }

  function lireCsv(texte, separateur) {
    var s = String(texte).replace(/^\ufeff/, "");
    var sep = separateur || detecterSeparateur(s);
    var lignes = [];
    var ligne = [];
    var champ = "";
    var i = 0;
    var guillemets = false;
    while (i < s.length) {
      var c = s.charAt(i);
      if (guillemets) {
        if (c === '"') {
          if (s.charAt(i + 1) === '"') { champ += '"'; i += 2; continue; }
          guillemets = false; i++; continue;
        }
        champ += c; i++; continue;
      }
      if (c === '"' && champ === "") { guillemets = true; i++; continue; }
      if (c === sep) { ligne.push(champ); champ = ""; i++; continue; }
      if (c === "\r" || c === "\n") {
        ligne.push(champ); champ = "";
        lignes.push(ligne); ligne = [];
        if (c === "\r" && s.charAt(i + 1) === "\n") i++;
        i++; continue;
      }
      champ += c; i++;
    }
    if (champ !== "" || ligne.length) { ligne.push(champ); lignes.push(ligne); }
    lignes = lignes.filter(function (l) { return !(l.length === 1 && l[0] === ""); });
    return { separateur: sep, entetes: lignes[0] || [], lignes: lignes.slice(1) };
  }

  function ecrireCsv(entetes, lignes, separateur) {
    var sep = separateur || ";";
    function champ(v) {
      var t = v == null ? "" : String(v);
      return /["\r\n]/.test(t) || t.indexOf(sep) >= 0 ? '"' + t.replace(/"/g, '""') + '"' : t;
    }
    return [entetes].concat(lignes).map(function (l) {
      return l.map(champ).join(sep);
    }).join("\r\n") + "\r\n";
  }

  /** Anonymise le texte d'un fichier CSV. `regles` : { "Nom de colonne": type }. */
  function anonymiserCsv(texte, regles, secret, options) {
    var t = lireCsv(texte, options && options.separateur);
    var indices = {};
    Object.keys(regles).forEach(function (col) {
      var i = t.entetes.indexOf(col);
      if (i < 0) throw erreur("Colonne absente du fichier : " + col);
      indices[i] = regles[col];
    });
    var lignes = anonymiserLignes(t.lignes, indices, secret, options);
    return ecrireCsv(t.entetes, lignes, t.separateur);
  }

  return {
    version: "1.0.0",
    donnees: DONNEES,
    // téléphone
    analyserTelephone: analyserTelephone,
    estTelephoneValide: estTelephoneValide,
    formaterTelephone: formaterTelephone,
    operateurDe: operateurDe,
    prefixes: prefixes,
    // géographie
    regions: regions,
    trouverRegion: trouverRegion,
    districts: districts,
    trouverDistrict: trouverDistrict,
    // ariary
    formaterAriary: formaterAriary,
    lireAriary: lireAriary,
    // fausses données
    creerGenerateur: creerGenerateur,
    fauxPersonnes: fauxPersonnes,
    // anonymisation
    TYPES: TYPES.slice(),
    anonymiserValeur: anonymiserValeur,
    anonymiserLignes: anonymiserLignes,
    anonymiserCsv: anonymiserCsv,
    devinerType: devinerType,
    // CSV
    lireCsv: lireCsv,
    ecrireCsv: ecrireCsv,
    // outils
    simplifier: simplifier,
    cle: cle,
    empreinte: empreinte,
    aleatoire: aleatoire
  };
});
