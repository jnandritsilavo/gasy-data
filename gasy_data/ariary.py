"""Montants en ariary : lecture et mise en forme."""
import math
import re

from ._outils import GasyDataError, arrondi


def lire_ariary(texte):
    """« 1 250 000 Ar », « 1.250.000 », « MGA 1,250,000 », « 1 250 000,00 » → 1250000."""
    if isinstance(texte, (int, float)) and not isinstance(texte, bool):
        return texte
    s = ("" if texte is None else str(texte)).strip()
    s = re.sub(r"^(mga|ar)\.?\s*", "", s, flags=re.I)
    s = re.sub(r"\s*(ariary|mga|ar)\.?$", "", s, flags=re.I)
    negatif = s.startswith("-")
    s = re.sub(r"[\s\u00a0\u202f]", "", s[1:] if negatif else s)
    s = re.sub(r"[.,]00$", "", s)
    if not re.fullmatch(r"\d{1,3}([.,]?\d{3})*", s) and not re.fullmatch(r"\d+", s):
        raise GasyDataError("Montant illisible : " + str(texte))
    n = int(re.sub(r"[.,]", "", s))
    return -n if negatif else n


def formater_ariary(montant, symbole="Ar", separateur=" "):
    """1250000 → « 1 250 000 Ar »."""
    n = lire_ariary(montant)
    if isinstance(n, float) and not math.isfinite(n):
        raise GasyDataError("Montant invalide.")
    negatif = n < 0
    entier = str(arrondi(abs(n)))
    groupes = re.sub(r"\B(?=(\d{3})+(?!\d))", separateur, entier)
    return ("-" if negatif else "") + groupes + (" " + symbole if symbole else "")
