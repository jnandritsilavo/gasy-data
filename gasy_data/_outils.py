"""Outils communs : simplification de texte, empreinte, hasard reproductible."""
import json
import os
import re
import unicodedata

_MASQUE = 0xFFFFFFFF

with open(os.path.join(os.path.dirname(__file__), "donnees.json"), encoding="utf-8") as _f:
    DONNEES = json.load(_f)


class GasyDataError(ValueError):
    """Erreur levée pour une saisie invalide."""


def simplifier(texte):
    """Minuscules, sans accents, tirets, apostrophes et espaces multiples."""
    s = unicodedata.normalize("NFD", "" if texte is None else str(texte))
    s = "".join(c for c in s if not ("\u0300" <= c <= "\u036f"))
    s = s.lower()
    s = re.sub(r"[\u2019'`\-_.]", " ", s)
    s = re.sub(r"\s+", " ", s)
    return s.strip()


def cle(texte):
    """Clé de recherche : « Amoron'i Mania » = « amoroni mania »."""
    return re.sub(r"[^a-z0-9]", "", simplifier(texte))


def sans_accents(texte):
    s = unicodedata.normalize("NFD", str(texte))
    return "".join(c for c in s if not ("\u0300" <= c <= "\u036f"))


def _imul(a, b):
    return ((a & _MASQUE) * (b & _MASQUE)) & _MASQUE


def empreinte(texte):
    """Empreinte FNV-1a 32 bits d'un texte (UTF-8, forme NFC)."""
    h = 0x811C9DC5
    for octet in unicodedata.normalize("NFC", str(texte)).encode("utf-8"):
        h ^= octet
        h = _imul(h, 0x01000193)
    return h


def aleatoire(graine):
    """Générateur mulberry32 : renvoie une fonction qui donne un nombre dans [0, 1[.

    Donne exactement la même suite que la version JavaScript.
    """
    if isinstance(graine, int) and not isinstance(graine, bool):
        etat = [graine & _MASQUE]
    else:
        etat = [empreinte("" if graine is None else str(graine))]

    def hasard():
        a = (etat[0] + 0x6D2B79F5) & _MASQUE
        etat[0] = a
        t = _imul(a ^ (a >> 15), 1 | a)
        t = ((t + _imul(t ^ (t >> 7), 61 | t)) & _MASQUE) ^ t
        return ((t ^ (t >> 14)) & _MASQUE) / 4294967296

    return hasard


def arrondi(x):
    """Arrondi comme Math.round en JavaScript (0,5 vers le haut)."""
    import math

    return int(math.floor(x + 0.5))
