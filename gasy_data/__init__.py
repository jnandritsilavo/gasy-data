"""gasy-data : valider, mettre en forme et inventer des données malgaches.

Numéros de téléphone et opérateurs, régions et districts, montants en ariary,
fausses données de test et anonymisation. La même graine donne les mêmes
résultats qu'en JavaScript.
"""
from ._outils import DONNEES, GasyDataError, aleatoire, cle, empreinte, simplifier
from .anonymiser import TYPES, anonymiser_csv, anonymiser_lignes, anonymiser_valeur, deviner_type
from .ariary import formater_ariary, lire_ariary
from .csvgasy import ecrire_csv, lire_csv
from .faux import Generateur, creer_generateur, faux_personnes
from .geo import districts, regions, trouver_district, trouver_region
from .telephone import (analyser_telephone, est_telephone_valide, formater_telephone,
                        operateur_de, prefixes)

__version__ = "1.0.0"

__all__ = [
    "DONNEES", "GasyDataError", "TYPES", "Generateur", "aleatoire", "analyser_telephone",
    "anonymiser_csv", "anonymiser_lignes", "anonymiser_valeur", "cle", "creer_generateur",
    "deviner_type", "districts", "ecrire_csv", "empreinte", "est_telephone_valide",
    "faux_personnes", "formater_ariary", "formater_telephone", "lire_ariary", "lire_csv",
    "operateur_de", "prefixes", "regions", "simplifier", "trouver_district", "trouver_region",
]
