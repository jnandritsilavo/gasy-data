/* Page de démonstration de gasy-data. Rien n'est envoyé sur Internet. */
(function () {
  "use strict";
  var G = window.GasyData;
  var $ = function (id) { return document.getElementById(id); };

  function cellule(ligne, texte, classe, entete) {
    var c = document.createElement(entete ? "th" : "td");
    c.textContent = texte == null ? "" : String(texte);
    if (classe) c.className = classe;
    ligne.appendChild(c);
    return c;
  }

  function remplirTableau(table, entetes, lignes) {
    table.textContent = "";
    var tete = table.createTHead().insertRow();
    entetes.forEach(function (e) { cellule(tete, e, null, true); });
    var corps = table.createTBody();
    lignes.forEach(function (l) {
      var tr = corps.insertRow();
      l.forEach(function (v) {
        if (v && typeof v === "object") cellule(tr, v.texte, v.classe);
        else cellule(tr, v);
      });
    });
  }

  function telecharger(nom, contenu, type) {
    var lien = document.createElement("a");
    lien.href = URL.createObjectURL(new Blob([contenu], { type: type }));
    lien.download = nom;
    document.body.appendChild(lien);
    lien.click();
    setTimeout(function () { URL.revokeObjectURL(lien.href); lien.remove(); }, 1000);
  }

  // Onglets ------------------------------------------------------------------
  var boutons = document.querySelectorAll("nav button");
  boutons.forEach(function (b) {
    b.addEventListener("click", function () {
      boutons.forEach(function (x) {
        x.setAttribute("aria-selected", String(x === b));
        $("onglet-" + x.dataset.onglet).hidden = x !== b;
      });
    });
  });

  // Numéros ------------------------------------------------------------------
  var resultatsTel = [];
  function majTel() {
    resultatsTel = $("numeros").value.split(/\r?\n/).filter(function (l) { return l.trim(); })
      .map(G.analyserTelephone);
    remplirTableau($("tableau-tel"), ["Saisie", "Résultat", "Opérateur", "Affichage", "International"],
      resultatsTel.map(function (r) {
        return r.valide
          ? [r.saisie, { texte: "valide", classe: "ok" }, r.operateur || "fixe", r.affichage, r.international]
          : [r.saisie, { texte: r.raison, classe: "ko" }, "", "", ""];
      }));
  }
  $("numeros").addEventListener("input", majTel);
  $("copier-tel").addEventListener("click", function () {
    var texte = ["Saisie\tValide\tOpérateur\tAffichage\tInternational"].concat(resultatsTel.map(function (r) {
      return [r.saisie, r.valide ? "oui" : "non", r.valide ? (r.operateur || "fixe") : r.raison,
        r.affichage || "", r.international || ""].join("\t");
    })).join("\n");
    if (navigator.clipboard) navigator.clipboard.writeText(texte);
  });
  majTel();

  // Régions et districts ------------------------------------------------------
  function majGeo() {
    var q = G.cle($("recherche-geo").value);
    var tous = G.districts().filter(function (d) {
      return !q || G.cle(d.nom).indexOf(q) >= 0 || G.cle(d.region).indexOf(q) >= 0 || G.cle(d.province).indexOf(q) >= 0;
    });
    $("compte-geo").textContent = tous.length + " district" + (tous.length > 1 ? "s" : "") +
      " sur " + G.districts().length + ", dans " + G.regions().length + " régions.";
    remplirTableau($("tableau-geo"), ["District", "Région", "Ancienne province"],
      tous.map(function (d) { return [d.nom, d.region, d.province]; }));
  }
  $("recherche-geo").addEventListener("input", majGeo);
  majGeo();

  // Fausses données ------------------------------------------------------------
  var ENTETES = ["nom", "prenom", "sexe", "dateNaissance", "telephone", "email", "adresse", "district", "region"];
  var personnes = [];
  function generer() {
    var n = Math.max(1, Math.min(10000, parseInt($("nombre").value, 10) || 20));
    var g = $("graine").value.trim();
    personnes = G.fauxPersonnes(n, /^\d+$/.test(g) ? Number(g) : g);
    remplirTableau($("tableau-faux"), ["Nom", "Prénom", "Sexe", "Naissance", "Téléphone", "E-mail", "Adresse", "Région"],
      personnes.slice(0, 200).map(function (p) {
        return [p.nom, p.prenom, p.sexe, p.dateNaissance, p.telephone, p.email, p.adresse, p.region];
      }));
  }
  $("generer").addEventListener("click", generer);
  $("telecharger-csv").addEventListener("click", function () {
    var csv = G.ecrireCsv(ENTETES, personnes.map(function (p) { return ENTETES.map(function (e) { return p[e]; }); }), ";");
    telecharger("fausses-personnes.csv", "\ufeff" + csv, "text/csv;charset=utf-8");
  });
  $("telecharger-json").addEventListener("click", function () {
    telecharger("fausses-personnes.json", JSON.stringify(personnes, null, 2), "application/json");
  });
  generer();

  // Anonymisation ----------------------------------------------------------------
  var fichier = null;
  var texteCsv = "";
  $("fichier").addEventListener("change", function () {
    $("erreur-anon").textContent = "";
    fichier = this.files[0] || null;
    $("anonymiser").disabled = !fichier;
    if (!fichier) return;
    var lecteur = new FileReader();
    lecteur.onload = function () {
      texteCsv = String(lecteur.result);
      var t = G.lireCsv(texteCsv);
      var table = $("tableau-colonnes");
      remplirTableau(table, ["Colonne", "Exemple", "Remplacer par"], []);
      var corps = table.tBodies[0];
      t.entetes.forEach(function (col, i) {
        var tr = corps.insertRow();
        cellule(tr, col);
        cellule(tr, t.lignes[0] ? t.lignes[0][i] : "");
        var td = tr.insertCell();
        var choix = document.createElement("select");
        choix.dataset.colonne = col;
        G.TYPES.forEach(function (type) {
          var o = document.createElement("option");
          o.value = type;
          o.textContent = type;
          choix.appendChild(o);
        });
        choix.value = G.devinerType(col);
        td.appendChild(choix);
      });
    };
    lecteur.onerror = function () { $("erreur-anon").textContent = "Impossible de lire ce fichier."; };
    lecteur.readAsText(fichier, "utf-8");
  });
  $("anonymiser").addEventListener("click", function () {
    $("erreur-anon").textContent = "";
    var regles = {};
    document.querySelectorAll("#tableau-colonnes select").forEach(function (s) {
      if (s.value !== "garder") regles[s.dataset.colonne] = s.value;
    });
    try {
      var sortie = G.anonymiserCsv(texteCsv, regles, $("cle").value);
      var nom = fichier.name.replace(/\.csv$/i, "") + "-anonyme.csv";
      telecharger(nom, "\ufeff" + sortie, "text/csv;charset=utf-8");
    } catch (e) {
      $("erreur-anon").textContent = e.message;
    }
  });
})();
