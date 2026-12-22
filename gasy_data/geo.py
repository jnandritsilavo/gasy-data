"""Régions et districts de Madagascar."""
from ._outils import DONNEES, GasyDataError, cle


def _copie(r):
    return {"nom": r["nom"], "province": r["province"], "districts": list(r["districts"])}


def regions():
    return [_copie(r) for r in DONNEES["regions"]]


def trouver_region(nom):
    c = cle(nom)
    for r in DONNEES["regions"]:
        if cle(r["nom"]) == c:
            return _copie(r)
    return None


def districts(region=None):
    """Tous les districts, ou ceux d'une région : [{nom, region, province}]."""
    cible = cle(region) if region else None
    liste = []
    for r in DONNEES["regions"]:
        if cible and cle(r["nom"]) != cible:
            continue
        for d in r["districts"]:
            liste.append({"nom": d, "region": r["nom"], "province": r["province"]})
    if cible and not liste:
        raise GasyDataError("Région inconnue : " + str(region))
    return liste


def trouver_district(nom):
    c = cle(nom)
    for d in districts():
        if cle(d["nom"]) == c:
            return d
    return None
