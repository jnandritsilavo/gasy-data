"""Numéros de téléphone malgaches : validation, mise en forme, opérateur."""
import re

from ._outils import DONNEES, GasyDataError, cle

FORMATS = ("affichage", "national", "international", "affichageInternational")


def _invalide(saisie, raison):
    return {"valide": False, "saisie": saisie, "raison": raison}


def analyser_telephone(saisie):
    """Analyse un numéro écrit n'importe comment.

    Accepte « 034 12 345 67 », « +261 34 12 345 67 », « 00261341234567 »,
    « 341234567 », « +261 (0)34 12 345 67 ».
    """
    if saisie is None:
        return _invalide(saisie, "Numéro vide.")
    brut = str(saisie).strip()
    if not brut:
        return _invalide(saisie, "Numéro vide.")
    if re.search(r"[a-z]", brut, re.I):
        return _invalide(saisie, "Le numéro contient des lettres.")
    plus = brut.startswith("+")
    chiffres = re.sub(r"\D", "", brut.replace("(0)", ""))
    if chiffres.startswith("00261"):
        national = chiffres[5:]
    elif chiffres.startswith("261") and (plus or len(chiffres) >= 12):
        national = chiffres[3:]
    elif plus:
        return _invalide(saisie, "Ce n'est pas un numéro de Madagascar (+261).")
    else:
        national = chiffres
    if len(national) == 10 and national.startswith("0"):
        national = national[1:]
    if len(national) != 9:
        return _invalide(saisie, "Un numéro malgache a 10 chiffres en comptant le 0 du début.")
    prefixe = "0" + national[:2]
    info = DONNEES["prefixes"].get(prefixe)
    if not info:
        return _invalide(saisie, "Préfixe " + prefixe + " inconnu.")
    n = "0" + national
    return {
        "valide": True,
        "saisie": saisie,
        "type": info["type"],
        "operateur": info["operateur"],
        "ancienNom": info.get("ancienNom"),
        "prefixe": prefixe,
        "national": n,
        "international": "+261" + national,
        "affichage": n[:3] + " " + n[3:5] + " " + n[5:8] + " " + n[8:],
        "affichageInternational": "+261 " + national[:2] + " " + national[2:4] + " "
        + national[4:7] + " " + national[7:],
    }


def est_telephone_valide(saisie, mobile_seulement=False):
    a = analyser_telephone(saisie)
    if not a["valide"]:
        return False
    return not (mobile_seulement and a["type"] != "mobile")


def formater_telephone(saisie, format="affichage"):
    """Formats : affichage, national, international, affichageInternational."""
    a = analyser_telephone(saisie)
    if not a["valide"]:
        raise GasyDataError(a["raison"])
    if format not in FORMATS:
        raise GasyDataError("Format inconnu : " + str(format))
    return a[format]


def operateur_de(saisie):
    a = analyser_telephone(saisie)
    return a["operateur"] if a["valide"] else None


def prefixes(operateur=None):
    """Préfixes connus, éventuellement filtrés par opérateur (« Yas » ou « Telma »)."""
    cible = cle(operateur) if operateur else None
    resultat = []
    for p in sorted(DONNEES["prefixes"]):
        i = DONNEES["prefixes"][p]
        if cible is None or cle(i["operateur"]) == cible or cle(i.get("ancienNom")) == cible:
            resultat.append(p)
    return resultat
