"""Fausses données malgaches pour les tests. Même graine → mêmes données qu'en JavaScript."""
import datetime
import math
import re

from ._outils import DONNEES, GasyDataError, aleatoire, sans_accents
from .geo import districts
from .telephone import formater_telephone, prefixes

_ROMAINS = ["I", "II", "III", "IV", "V", "VI"]
_LETTRES = ["A", "B", "C", "D", "E", "F", "G", "H", "J", "K", "M"]


def _choisir(hasard, liste):
    return liste[int(math.floor(hasard() * len(liste)))]


def _entier_entre(hasard, mini, maxi):
    return mini + int(math.floor(hasard() * (maxi - mini + 1)))


def _chiffres(hasard, n):
    return "".join(str(int(math.floor(hasard() * 10))) for _ in range(n))


class Generateur:
    """Générateur de fausses données. Les noms de champs des résultats sont les
    mêmes qu'en JavaScript (dateNaissance, etc.)."""

    def __init__(self, graine=2026):
        self.hasard = aleatoire(2026 if graine is None else graine)
        self._mobiles = [p for p in prefixes() if DONNEES["prefixes"][p]["type"] == "mobile"]
        self._districts = districts()
        self._prenoms = DONNEES["prenoms"]["M"] + DONNEES["prenoms"]["F"]

    def sexe(self):
        return "M" if self.hasard() < 0.5 else "F"

    def prenom(self, sexe=None):
        if sexe in ("M", "F"):
            return _choisir(self.hasard, DONNEES["prenoms"][sexe])
        return _choisir(self.hasard, self._prenoms)

    def nom(self):
        return _choisir(self.hasard, DONNEES["noms"])

    def nom_complet(self, sexe=None):
        """Ordre malgache des papiers officiels : NOM en majuscules, puis prénom."""
        nom = self.nom()
        return nom.upper() + " " + self.prenom(sexe)

    def telephone(self, operateur=None):
        liste = prefixes(operateur) if operateur else self._mobiles
        if not liste:
            raise GasyDataError("Opérateur inconnu : " + str(operateur))
        p = _choisir(self.hasard, liste)
        return formater_telephone(p + _chiffres(self.hasard, 7), "affichage")

    def email(self, prenom=None, nom=None):
        p = prenom or self.prenom()
        n = nom or self.nom()
        local = re.sub(r"[^a-z0-9.]", "", (sans_accents(p) + "." + sans_accents(n)).lower())
        numero = _entier_entre(self.hasard, 1, 99)
        return local + str(numero) + "@" + _choisir(self.hasard, DONNEES["domainesEmail"])

    def district(self):
        return dict(_choisir(self.hasard, self._districts))

    def _adresse_dans(self, lieu):
        romain = _choisir(self.hasard, _ROMAINS)
        lettre = _choisir(self.hasard, _LETTRES)
        numero = _entier_entre(self.hasard, 1, 199)
        return "Lot " + romain + " " + lettre + " " + str(numero) + ", " + lieu

    def adresse(self):
        return self._adresse_dans(self.district()["nom"])

    def montant(self, mini=1000, maxi=1000000, pas=100):
        """Montant arrondi à `pas` ariary."""
        bas = -((-mini) // pas)
        haut = maxi // pas
        if haut < bas:
            raise GasyDataError("Intervalle de montant vide.")
        return _entier_entre(self.hasard, bas, haut) * pas

    def date(self, annee_min=1960, annee_max=2005):
        """Date ISO (AAAA-MM-JJ) entre deux années incluses."""
        debut = datetime.date(annee_min, 1, 1)
        jours = (datetime.date(annee_max, 12, 31) - debut).days
        return (debut + datetime.timedelta(days=_entier_entre(self.hasard, 0, jours))).isoformat()

    def personne(self):
        sexe = self.sexe()
        prenom = self.prenom(sexe)
        nom = self.nom()
        lieu = self.district()
        date_naissance = self.date(1960, 2005)
        telephone = self.telephone()
        email = self.email(prenom, nom)
        adresse = self._adresse_dans(lieu["nom"])
        return {
            "nom": nom.upper(),
            "prenom": prenom,
            "sexe": sexe,
            "dateNaissance": date_naissance,
            "telephone": telephone,
            "email": email,
            "adresse": adresse,
            "district": lieu["nom"],
            "region": lieu["region"],
        }

    def personnes(self, n):
        return [self.personne() for _ in range(n)]


def creer_generateur(graine=2026):
    return Generateur(graine)


def faux_personnes(n=10, graine=2026):
    return Generateur(graine).personnes(n)
