"""Anonymisation : même valeur + même clé → même fausse valeur (les liens restent bons)."""
import datetime
import re

from ._outils import DONNEES, GasyDataError, arrondi, simplifier
from .ariary import formater_ariary, lire_ariary
from .csvgasy import ecrire_csv, lire_csv
from .faux import Generateur, _chiffres, _choisir, _entier_entre
from .telephone import analyser_telephone, formater_telephone, prefixes

TYPES = ["garder", "nom", "prenom", "nomComplet", "telephone", "email",
         "adresse", "montant", "date", "masquer", "vider"]


def anonymiser_valeur(valeur, type, secret="", variation=0.1, decalage_jours=30):
    if type not in TYPES:
        raise GasyDataError("Type d'anonymisation inconnu : " + str(type))
    if type == "garder":
        return valeur
    if valeur is None:
        return None
    if str(valeur).strip() == "":
        return ""
    if type == "vider":
        return ""
    texte = str(valeur).strip()
    if type == "masquer":
        return texte[0] + re.sub(r"\S", "*", texte[1:])
    if type == "telephone":
        base = analyser_telephone(texte).get("national") or texte
    else:
        base = simplifier(texte)
    g = Generateur(("" if secret is None else str(secret)) + "\u0000" + type + "\u0000" + base)
    if type == "nom":
        return g.nom().upper() if re.fullmatch(r"[^a-z]*", texte) else g.nom()
    if type == "prenom":
        return g.prenom()
    if type == "nomComplet":
        return g.nom_complet()
    if type == "email":
        return g.email()
    if type == "adresse":
        return g.adresse()
    if type == "telephone":
        a = analyser_telephone(texte)
        if a["valide"] and a["type"] == "mobile":
            p = a["prefixe"]
        else:
            p = _choisir(g.hasard, [x for x in prefixes() if DONNEES["prefixes"][x]["type"] == "mobile"])
        return formater_telephone(p + _chiffres(g.hasard, 7), "affichage")
    if type == "montant":
        m = lire_ariary(texte)
        facteur = 1 - variation + 2 * variation * g.hasard()
        resultat = arrondi((m * facteur) / 100) * 100
        groupe = re.search(r"\d[ \u00a0\u202f]\d{3}", texte)
        symbole = re.search(r"(^|\s)(ar|ariary|mga)\.?$", texte, re.I)
        return formater_ariary(resultat, symbole=symbole.group(2) if symbole else "",
                               separateur=" " if groupe else "")
    if type == "date":
        r = re.fullmatch(r"(\d{4})-(\d{2})-(\d{2})", texte)
        if not r:
            raise GasyDataError("Date attendue au format AAAA-MM-JJ : " + texte)
        decalage = _entier_entre(g.hasard, -decalage_jours, decalage_jours)
        d = datetime.date(int(r.group(1)), int(r.group(2)), int(r.group(3)))
        return (d + datetime.timedelta(days=decalage)).isoformat()
    return valeur


def deviner_type(nom_colonne):
    """Propose un type d'anonymisation d'après le nom de la colonne."""
    c = simplifier(nom_colonne)
    regles = [
        (r"(^| )(tel|telephone|phone|mobile|portable|contact|numero tel)( |$)", "telephone"),
        (r"mail", "email"),
        (r"(nom complet|full ?name|nom et prenom|nom prenom|anarana feno)", "nomComplet"),
        (r"(prenom|first ?name|anarana fanampiny)", "prenom"),
        (r"(^| )(nom|name|anarana|last ?name|surname)( |$)", "nom"),
        (r"(adresse|address|lot|domicile|fonenana)", "adresse"),
        (r"(montant|salaire|solde|amount|prix|vola|total)", "montant"),
        (r"(naissance|birth|date de)", "date"),
        (r"(cin|nif|stat|passeport|iban|rib|compte|password|mot de passe)", "masquer"),
    ]
    for motif, t in regles:
        if re.search(motif, c):
            return t
    return "garder"


def anonymiser_lignes(lignes, regles, secret="", **options):
    """`regles` : {colonne: type} pour des dict, {indice: type} pour des listes."""
    resultat = []
    for ligne in lignes:
        copie = list(ligne) if isinstance(ligne, (list, tuple)) else dict(ligne)
        for col, t in regles.items():
            if isinstance(copie, list):
                if isinstance(col, int) and 0 <= col < len(copie):
                    copie[col] = anonymiser_valeur(copie[col], t, secret, **options)
            elif col in copie:
                copie[col] = anonymiser_valeur(copie[col], t, secret, **options)
        resultat.append(copie)
    return resultat


def anonymiser_csv(texte, regles, secret="", separateur=None, **options):
    """Anonymise le texte d'un fichier CSV. `regles` : {"Nom de colonne": type}."""
    t = lire_csv(texte, separateur)
    indices = {}
    for col, typ in regles.items():
        if col not in t["entetes"]:
            raise GasyDataError("Colonne absente du fichier : " + col)
        indices[t["entetes"].index(col)] = typ
    lignes = anonymiser_lignes(t["lignes"], indices, secret, **options)
    return ecrire_csv(t["entetes"], lignes, t["separateur"])
